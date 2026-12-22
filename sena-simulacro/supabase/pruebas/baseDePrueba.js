// PostgreSQL real dentro de Node (PGlite) con lo mínimo que Supabase ya trae:
// los roles anon, authenticated y service_role, la tabla auth.users y auth.uid().
// Permite probar esquema.sql y sus permisos sin conectarse a producción.
import { PGlite } from '@electric-sql/pglite'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const sql = (archivo) => readFileSync(resolve(process.cwd(), 'supabase', archivo), 'utf8')
export const ESQUEMA = sql('esquema.sql')
export const ESQUEMA_V5 = sql('pruebas/esquema-v5.sql')

const ENTORNO_SUPABASE = `
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;
  create schema auth;
  create table auth.users (
    id uuid primary key default gen_random_uuid(),
    email text,
    raw_user_meta_data jsonb default '{}'::jsonb
  );
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema auth, public to anon, authenticated, service_role;
  grant execute on function auth.uid() to anon, authenticated, service_role;
  -- Supabase concede todo por defecto sobre lo que se cree en public
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
`

export async function crearBase(esquema = ESQUEMA) {
  const db = new PGlite()
  await db.exec(ENTORNO_SUPABASE)
  if (esquema) await db.exec(esquema)
  return db
}

// Ejecuta una consulta como lo haría la API: con el rol y el usuario del token.
// Devuelve { filas, afectadas } o { codigo, mensaje } si PostgreSQL la rechaza.
async function como(db, rol, usuario, consulta, parametros) {
  try {
    return await db.transaction(async tx => {
      await tx.query("select set_config('request.jwt.claim.sub', $1, true)", [usuario ?? ''])
      await tx.exec(`set local role ${rol}`)
      const r = await tx.query(consulta, parametros)
      return { filas: r.rows, afectadas: r.affectedRows }
    })
  } catch (error) {
    return { codigo: error.code, mensaje: error.message, restriccion: error.constraint }
  }
}
export const comoAnonimo = (db, q, p) => como(db, 'anon', null, q, p)
export const comoDocente = (db, id, q, p) => como(db, 'authenticated', id, q, p)

export async function registrar(db, email, datos = {}) {
  const r = await db.query('insert into auth.users (email, raw_user_meta_data) values ($1, $2) returning id', [email, datos])
  return r.rows[0].id
}

export const enviar = (db, d) => comoAnonimo(db,
  'select public.enviar_resultado($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)',
  [d.p_codigo, d.p_estudiante, d.p_total, d.p_correctas, d.p_porcentaje, d.p_global, d.p_modo,
    d.p_por_prueba, d.p_por_habilidad, d.p_clave ?? null])
