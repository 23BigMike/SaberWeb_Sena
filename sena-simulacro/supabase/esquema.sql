-- =====================================================================
-- Panel docente — Simulacro Saber 11°
-- Pegar completo en Supabase: SQL Editor → New query → Run.
-- Se puede ejecutar más de una vez sin dañar nada.
--
-- Modelo:
--   * El docente tiene cuenta (Supabase Auth) y crea grupos con un código.
--   * El estudiante NO tiene cuenta: envía su resultado con el código del
--     grupo y su nombre, mediante la función enviar_resultado().
--   * El estudiante no puede leer nada. Cada docente solo ve sus grupos
--     y los resultados de sus grupos (Row Level Security).
--   * Datos mínimos (Ley 1581 de 2012): nombre del estudiante y resultados.
-- =====================================================================

-- Código de 6 caracteres, sin letras que se confundan (I/1, O/0)
create or replace function public.generar_codigo()
returns text
language plpgsql
volatile
set search_path = ''
as $$
declare
  alfabeto constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  codigo text := '';
begin
  for i in 1..6 loop
    codigo := codigo || substr(alfabeto, 1 + floor(random() * length(alfabeto))::int, 1);
  end loop;
  return codigo;
end;
$$;

-- ---------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------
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

-- ---------------------------------------------------------------------
-- Permisos: los visitantes sin cuenta (anon) no tocan las tablas;
-- solo pueden usar las dos funciones de más abajo.
-- ---------------------------------------------------------------------
revoke all on public.grupos, public.resultados from anon;
grant select, insert, update, delete on public.grupos to authenticated;
grant select, delete on public.resultados to authenticated;

alter table public.grupos enable row level security;
alter table public.resultados enable row level security;

drop policy if exists "docente ve sus grupos" on public.grupos;
create policy "docente ve sus grupos" on public.grupos
  for select to authenticated using (docente_id = (select auth.uid()));

drop policy if exists "docente crea grupos" on public.grupos;
create policy "docente crea grupos" on public.grupos
  for insert to authenticated with check (docente_id = (select auth.uid()));

drop policy if exists "docente edita sus grupos" on public.grupos;
create policy "docente edita sus grupos" on public.grupos
  for update to authenticated
  using (docente_id = (select auth.uid()))
  with check (docente_id = (select auth.uid()));

drop policy if exists "docente borra sus grupos" on public.grupos;
create policy "docente borra sus grupos" on public.grupos
  for delete to authenticated using (docente_id = (select auth.uid()));

drop policy if exists "docente ve resultados de sus grupos" on public.resultados;
create policy "docente ve resultados de sus grupos" on public.resultados
  for select to authenticated using (
    exists (select 1 from public.grupos g where g.id = grupo_id and g.docente_id = (select auth.uid()))
  );

drop policy if exists "docente borra resultados de sus grupos" on public.resultados;
create policy "docente borra resultados de sus grupos" on public.resultados
  for delete to authenticated using (
    exists (select 1 from public.grupos g where g.id = grupo_id and g.docente_id = (select auth.uid()))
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

-- Guarda el resultado de un simulacro en el grupo del código
create or replace function public.enviar_resultado(
  p_codigo        text,
  p_estudiante    text,
  p_total         int,
  p_correctas     int,
  p_porcentaje    int,
  p_global        int,
  p_modo          text,
  p_por_prueba    jsonb,
  p_por_habilidad jsonb
)
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_grupo uuid;
begin
  select g.id into v_grupo from public.grupos g where g.codigo = upper(trim(p_codigo));
  if v_grupo is null then
    raise exception 'Código de grupo no válido' using errcode = 'P0002';
  end if;

  insert into public.resultados
    (grupo_id, estudiante, total, correctas, porcentaje, puntaje_global, modo, por_prueba, por_habilidad)
  values
    (v_grupo, regexp_replace(trim(p_estudiante), '\s+', ' ', 'g'), p_total, p_correctas, p_porcentaje,
     p_global, coalesce(p_modo, 'estudio'), coalesce(p_por_prueba, '{}'::jsonb), coalesce(p_por_habilidad, '{}'::jsonb));
end;
$$;

revoke all on function public.grupo_por_codigo(text) from public;
revoke all on function public.enviar_resultado(text, text, int, int, int, int, text, jsonb, jsonb) from public;
revoke all on function public.generar_codigo() from public, anon;
grant execute on function public.grupo_por_codigo(text) to anon, authenticated;
grant execute on function public.enviar_resultado(text, text, int, int, int, int, text, jsonb, jsonb) to anon, authenticated;
grant execute on function public.generar_codigo() to authenticated;
