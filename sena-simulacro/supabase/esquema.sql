-- =====================================================================
-- SaberWeb SENA — Base de datos del panel docente (versión 6)
-- Autor: MIGUEL ANGEL NARVAEZ MONTUFAR
--
-- Pegar completo en Supabase: SQL Editor → New query → Run.
-- Sirve para una instalación nueva y para ACTUALIZAR la versión 5:
--   * Se puede ejecutar más de una vez.
--   * Es una sola transacción: si algo falla, no se aplica nada.
--   * No borra ni modifica filas de grupos o resultados.
--
-- Modelo:
--   * El docente tiene cuenta (Supabase Auth) y un perfil con su nombre y
--     su rol. Crea grupos con un código.
--   * El estudiante NO tiene cuenta: envía su resultado con el código del
--     grupo y su nombre, mediante la función enviar_resultado().
--   * El estudiante no puede leer nada. Cada docente activo solo ve sus
--     grupos y los resultados de sus grupos (Row Level Security).
--   * Datos mínimos (Ley 1581 de 2012): nombre del estudiante y resultados.
-- =====================================================================
begin;

-- ---------------------------------------------------------------------
-- Funciones de apoyo
-- ---------------------------------------------------------------------

-- Código de 6 caracteres, sin letras que se confundan (I/1, O/0).
-- Usa los bytes aleatorios de un UUID (generador criptográfico), no random().
create or replace function public.generar_codigo()
returns text
language plpgsql
volatile
set search_path = ''
as $$
declare
  alfabeto constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; -- 32 caracteres
  azar constant bytea := uuid_send(gen_random_uuid());
  codigo text := '';
begin
  for i in 0..5 loop
    codigo := codigo || substr(alfabeto, 1 + get_byte(azar, i) % 32, 1);
  end loop;
  return codigo;
end;
$$;

-- Nombre de persona: 2 a 60 caracteres, empieza por letra y tiene al menos dos;
-- admite tildes, números, espacios y . , ' ’ -  (misma regla que utils/validaciones.js)
create or replace function public.nombre_valido(p_nombre text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select coalesce(
    p_nombre ~ '^[A-Za-zÀ-ÖØ-öø-ÿĀ-ž][A-Za-zÀ-ÖØ-öø-ÿĀ-ž0-9 .,''’-]{0,58}[A-Za-zÀ-ÖØ-öø-ÿĀ-ž0-9.]$'
    and p_nombre ~ '[A-Za-zÀ-ÖØ-öø-ÿĀ-ž].*[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]', false);
$$;

-- Estructura de por_prueba y por_habilidad: { "clave": { "correctas": n, "total": n } }
-- con claves conocidas (p_patron), enteros y 0 <= correctas <= total.
create or replace function public.aciertos_validos(p_aciertos jsonb, p_patron text)
returns boolean
language plpgsql
immutable
set search_path = ''
as $$
declare
  clave text;
  valor jsonb;
begin
  if jsonb_typeof(p_aciertos) is distinct from 'object' then return false; end if;
  for clave, valor in select e.key, e.value from jsonb_each(p_aciertos) e loop
    if clave !~ p_patron
      or jsonb_typeof(valor) is distinct from 'object'
      or jsonb_typeof(valor -> 'correctas') is distinct from 'number'
      or jsonb_typeof(valor -> 'total') is distinct from 'number'
      or (valor - 'correctas' - 'total') <> '{}'::jsonb
      or (valor ->> 'correctas') !~ '^[0-9]{1,3}$'
      or (valor ->> 'total') !~ '^[1-9][0-9]{0,2}$'
    then return false; end if;
    if (valor ->> 'correctas')::int > (valor ->> 'total')::int then return false; end if;
  end loop;
  return true;
end;
$$;

-- Suma de "correctas" o "total" de todas las claves (llamar después de aciertos_validos)
create or replace function public.suma_aciertos(p_aciertos jsonb, p_campo text)
returns int
language sql
immutable
set search_path = ''
as $$
  select coalesce(sum((e.value ->> p_campo)::int), 0)::int from jsonb_each(p_aciertos) e;
$$;

-- El puntaje global solo existe si están las 5 pruebas, y debe corresponder a los
-- aciertos con los pesos 3-3-3-3-1. La app redondea cada prueba antes de ponderar,
-- lo que puede mover el resultado hasta 3 puntos: esa es la tolerancia.
create or replace function public.global_coherente(p_global int, p_por_prueba jsonb)
returns boolean
language plpgsql
immutable
set search_path = ''
as $$
declare
  esperado numeric;
begin
  if (select count(*) from jsonb_object_keys(p_por_prueba)) < 5 then
    return p_global is null;
  end if;
  if p_global is null then return false; end if;
  select 5 * sum((case when e.key = 'Inglés' then 1 else 3 end)
           * 100.0 * (e.value ->> 'correctas')::int / (e.value ->> 'total')::int) / 13
    into esperado from jsonb_each(p_por_prueba) e;
  return abs(p_global - esperado) <= 3;
end;
$$;

-- ---------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------

-- Perfil de cada cuenta: quién es y qué rol tiene. Relación 1 a 1 con auth.users.
-- El único rol con cuenta es "docente"; el estudiante entra sin cuenta (rol anon).
create table if not exists public.perfiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  nombre     text not null constraint perfiles_nombre_valido check (public.nombre_valido(nombre)),
  rol        text not null default 'docente' constraint perfiles_rol_valido check (rol in ('docente')),
  activo     boolean not null default true,
  creado_en  timestamptz not null default now()
);

create table if not exists public.grupos (
  id          uuid primary key default gen_random_uuid(),
  docente_id  uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nombre      text not null check (char_length(trim(nombre)) between 1 and 60),
  codigo      text not null unique default public.generar_codigo()
              check (codigo ~ '^[A-Z0-9]{4,12}$'),
  creado_en   timestamptz not null default now()
);

create index if not exists grupos_docente_idx on public.grupos (docente_id);

create table if not exists public.resultados (
  id             uuid primary key default gen_random_uuid(),
  grupo_id       uuid not null references public.grupos (id) on delete cascade,
  estudiante     text not null check (char_length(estudiante) between 2 and 60),
  total          int  not null check (total between 1 and 100),
  correctas      int  not null check (correctas between 0 and total),
  porcentaje     int  not null check (porcentaje between 0 and 100),
  puntaje_global int  check (puntaje_global between 0 and 500),
  modo           text not null default 'estudio' check (modo in ('estudio', 'examen')),
  por_prueba     jsonb not null default '{}'::jsonb check (octet_length(por_prueba::text) < 4000),
  por_habilidad  jsonb not null default '{}'::jsonb check (octet_length(por_habilidad::text) < 8000),
  creado_en      timestamptz not null default now()
);

create index if not exists resultados_grupo_fecha_idx on public.resultados (grupo_id, creado_en desc);

-- Identificador que genera la app para cada envío: si el mismo resultado llega dos
-- veces (reintento sin internet, dos pestañas), se guarda una sola vez.
alter table public.resultados add column if not exists clave_envio uuid;
create unique index if not exists resultados_clave_envio_idx on public.resultados (clave_envio);

-- ---------------------------------------------------------------------
-- Restricciones de la versión 6
-- Se agregan como NOT VALID: rigen para todo lo nuevo sin tocar lo que ya existe.
-- Después se intenta validar lo anterior; si hay filas viejas que no cumplen, se
-- conservan y solo queda un aviso.
-- ---------------------------------------------------------------------
alter table public.grupos drop constraint if exists grupos_nombre_limpio;
alter table public.grupos add constraint grupos_nombre_limpio
  check (nombre = btrim(nombre) and nombre !~ '[[:cntrl:]<>]') not valid;

alter table public.resultados drop constraint if exists resultados_estudiante_valido;
alter table public.resultados add constraint resultados_estudiante_valido
  check (public.nombre_valido(estudiante)) not valid;

-- Margen de medio punto por el redondeo
alter table public.resultados drop constraint if exists resultados_porcentaje_coherente;
alter table public.resultados add constraint resultados_porcentaje_coherente
  check (2 * abs(porcentaje * total - 100 * correctas) <= total) not valid;

alter table public.resultados drop constraint if exists resultados_por_prueba_coherente;
alter table public.resultados add constraint resultados_por_prueba_coherente
  check (case
    when public.aciertos_validos(por_prueba, '^(Lectura Crítica|Matemáticas|Sociales y Ciudadanas|Ciencias Naturales|Inglés)$')
    then public.suma_aciertos(por_prueba, 'total') = total
     and public.suma_aciertos(por_prueba, 'correctas') = correctas
     and public.global_coherente(puntaje_global, por_prueba)
    else false end) not valid;

alter table public.resultados drop constraint if exists resultados_por_habilidad_coherente;
alter table public.resultados add constraint resultados_por_habilidad_coherente
  check (case
    when public.aciertos_validos(por_habilidad, '^(lc|mat|soc|cn|ing)-[a-z]{1,30}$')
    then public.suma_aciertos(por_habilidad, 'total') <= total
     and public.suma_aciertos(por_habilidad, 'correctas') <= correctas
    else false end) not valid;

do $$
declare
  r record;
begin
  for r in
    select conrelid::regclass as tabla, conname from pg_constraint
    where connamespace = 'public'::regnamespace and contype = 'c' and not convalidated
  loop
    begin
      execute format('alter table %s validate constraint %I', r.tabla, r.conname);
    exception when check_violation then
      raise warning 'Hay filas anteriores que no cumplen %: se conservan sin cambios.', r.conname;
    end;
  end loop;

  -- Un docente no puede tener dos grupos con el mismo nombre
  if to_regclass('public.grupos_docente_nombre_idx') is null then
    begin
      create unique index grupos_docente_nombre_idx on public.grupos (docente_id, lower(nombre));
    exception when unique_violation then
      raise warning 'Hay grupos repetidos: cambia su nombre y vuelve a ejecutar el script para crear grupos_docente_nombre_idx.';
    end;
  end if;
end;
$$;

-- ---------------------------------------------------------------------
-- Perfiles: se crean solos con cada cuenta
-- ---------------------------------------------------------------------

-- Nombre inicial: el que escribió al registrarse o la primera parte del correo.
-- Los datos del registro los envía el cliente, por eso solo se toma el nombre
-- (y se valida); el rol nunca sale de ahí.
create or replace function public.nombre_inicial(p_nombre text, p_correo text)
returns text
language sql
immutable
set search_path = ''
as $$
  select case
    when public.nombre_valido(btrim(regexp_replace(p_nombre, '\s+', ' ', 'g')))
      then btrim(regexp_replace(p_nombre, '\s+', ' ', 'g'))
    when public.nombre_valido(split_part(p_correo, '@', 1)) then split_part(p_correo, '@', 1)
    else 'Docente' end;
$$;

create or replace function public.crear_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.perfiles (id, nombre)
  values (new.id, public.nombre_inicial(new.raw_user_meta_data ->> 'nombre', new.email))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists crear_perfil_al_registrarse on auth.users;
create trigger crear_perfil_al_registrarse
  after insert on auth.users
  for each row execute function public.crear_perfil();

-- Cuentas que ya existían antes de esta versión
insert into public.perfiles (id, nombre)
select u.id, public.nombre_inicial(u.raw_user_meta_data ->> 'nombre', u.email) from auth.users u
on conflict (id) do nothing;

-- ¿Quien hace la petición es un docente con la cuenta activa?
-- Para suspender una cuenta (desde el SQL Editor):
--   update public.perfiles set activo = false where id = '...';
create or replace function public.es_docente_activo()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.perfiles p
    where p.id = auth.uid() and p.rol = 'docente' and p.activo
  );
$$;

-- ---------------------------------------------------------------------
-- Permisos: los visitantes sin cuenta (anon) no tocan las tablas; solo usan las
-- dos funciones de más abajo. El docente solo recibe lo que necesita, columna a
-- columna: no puede elegir el código, cambiar de dueño un grupo ni tocar su rol.
-- ---------------------------------------------------------------------
revoke all on public.perfiles, public.grupos, public.resultados from anon, authenticated;
-- Quitar también los permisos por columna de una ejecución anterior
revoke insert (id, docente_id, nombre, codigo, creado_en), update (id, docente_id, nombre, codigo, creado_en)
  on public.grupos from authenticated;

grant select, update (nombre) on public.perfiles to authenticated;
grant select, insert (nombre), update (nombre), delete on public.grupos to authenticated;
grant select, delete on public.resultados to authenticated;
grant all on public.perfiles, public.grupos, public.resultados to service_role; -- respaldos

alter table public.perfiles enable row level security;
alter table public.grupos enable row level security;
alter table public.resultados enable row level security;

drop policy if exists "usuario ve su perfil" on public.perfiles;
create policy "usuario ve su perfil" on public.perfiles
  for select to authenticated using (id = (select auth.uid()));

drop policy if exists "docente activo edita su perfil" on public.perfiles;
create policy "docente activo edita su perfil" on public.perfiles
  for update to authenticated
  using (id = (select auth.uid()) and (select public.es_docente_activo()))
  with check (id = (select auth.uid()));

drop policy if exists "docente ve sus grupos" on public.grupos;
create policy "docente ve sus grupos" on public.grupos
  for select to authenticated
  using (docente_id = (select auth.uid()) and (select public.es_docente_activo()));

drop policy if exists "docente crea grupos" on public.grupos;
create policy "docente crea grupos" on public.grupos
  for insert to authenticated
  with check (docente_id = (select auth.uid()) and (select public.es_docente_activo()));

drop policy if exists "docente edita sus grupos" on public.grupos;
create policy "docente edita sus grupos" on public.grupos
  for update to authenticated
  using (docente_id = (select auth.uid()) and (select public.es_docente_activo()))
  with check (docente_id = (select auth.uid()));

drop policy if exists "docente borra sus grupos" on public.grupos;
create policy "docente borra sus grupos" on public.grupos
  for delete to authenticated
  using (docente_id = (select auth.uid()) and (select public.es_docente_activo()));

drop policy if exists "docente ve resultados de sus grupos" on public.resultados;
create policy "docente ve resultados de sus grupos" on public.resultados
  for select to authenticated using (
    (select public.es_docente_activo())
    and exists (select 1 from public.grupos g where g.id = grupo_id and g.docente_id = (select auth.uid()))
  );

drop policy if exists "docente borra resultados de sus grupos" on public.resultados;
create policy "docente borra resultados de sus grupos" on public.resultados
  for delete to authenticated using (
    (select public.es_docente_activo())
    and exists (select 1 from public.grupos g where g.id = grupo_id and g.docente_id = (select auth.uid()))
  );

-- ---------------------------------------------------------------------
-- Funciones para el estudiante (sin cuenta)
-- ---------------------------------------------------------------------

-- Devuelve el nombre del grupo si el código existe (para confirmar al unirse)
create or replace function public.grupo_por_codigo(p_codigo text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select g.nombre from public.grupos g where g.codigo = upper(trim(p_codigo));
$$;

-- Guarda el resultado de un simulacro en el grupo del código.
-- p_clave es opcional para que sigan funcionando las copias de la app que aún no
-- se han actualizado. Reemplaza a la función de 9 parámetros de la versión 5.
drop function if exists public.enviar_resultado(text, text, int, int, int, int, text, jsonb, jsonb);

create or replace function public.enviar_resultado(
  p_codigo        text,
  p_estudiante    text,
  p_total         int,
  p_correctas     int,
  p_porcentaje    int,
  p_global        int,
  p_modo          text,
  p_por_prueba    jsonb,
  p_por_habilidad jsonb,
  p_clave         uuid default null
)
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_grupo uuid;
  v_estudiante text := btrim(regexp_replace(p_estudiante, '\s+', ' ', 'g'));
begin
  select g.id into v_grupo from public.grupos g where g.codigo = upper(trim(p_codigo));
  if v_grupo is null then
    raise exception 'Código de grupo no válido' using errcode = 'P0002';
  end if;

  -- Freno a los envíos masivos. La app guarda máximo 20 pendientes, así que un
  -- estudiante que recupera la conexión no llega al límite. PT429 = HTTP 429.
  if (select count(*) from public.resultados r
      where r.grupo_id = v_grupo and r.creado_en > now() - interval '1 minute'
        and lower(r.estudiante) = lower(v_estudiante)) >= 30
    or (select count(*) from public.resultados r
      where r.grupo_id = v_grupo and r.creado_en > now() - interval '1 minute') >= 300
  then
    raise exception 'Demasiados envíos seguidos' using errcode = 'PT429';
  end if;

  insert into public.resultados
    (grupo_id, estudiante, total, correctas, porcentaje, puntaje_global, modo, por_prueba, por_habilidad, clave_envio)
  values
    (v_grupo, v_estudiante, p_total, p_correctas, p_porcentaje,
     p_global, coalesce(p_modo, 'estudio'), coalesce(p_por_prueba, '{}'::jsonb), coalesce(p_por_habilidad, '{}'::jsonb), p_clave)
  on conflict (clave_envio) do nothing;
end;
$$;

-- Supabase da permiso de ejecución a todos por defecto: se quita y se da uno a uno
revoke all on function
  public.generar_codigo(), public.nombre_valido(text), public.aciertos_validos(jsonb, text),
  public.suma_aciertos(jsonb, text), public.global_coherente(int, jsonb), public.nombre_inicial(text, text),
  public.crear_perfil(), public.es_docente_activo(), public.grupo_por_codigo(text),
  public.enviar_resultado(text, text, int, int, int, int, text, jsonb, jsonb, uuid)
  from public, anon, authenticated;

grant execute on function public.grupo_por_codigo(text) to anon, authenticated;
grant execute on function public.enviar_resultado(text, text, int, int, int, int, text, jsonb, jsonb, uuid) to anon, authenticated;
grant execute on function public.generar_codigo(), public.nombre_valido(text), public.es_docente_activo() to authenticated;
grant execute on function
  public.generar_codigo(), public.nombre_valido(text), public.aciertos_validos(jsonb, text),
  public.suma_aciertos(jsonb, text), public.global_coherente(int, jsonb) to service_role;

commit;

-- Avisar a la API de Supabase que la estructura cambió
notify pgrst, 'reload schema';
