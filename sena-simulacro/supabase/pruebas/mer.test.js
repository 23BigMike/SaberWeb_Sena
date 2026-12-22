// El diagrama entidad-relación debe describir exactamente la base de datos: si una
// tabla, columna, tipo o clave cambia en esquema.sql y no en el MER, esta prueba falla.
import { it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { crearBase } from './baseDePrueba.js'

const MER = readFileSync(resolve(process.cwd(), '../DOCUMENTACION_PLAN_MEJORAMIENTO/03_DIAGRAMA_MER/mer.mmd'), 'utf8').replace(/\r\n/g, '\n')

it('el MER coincide con las tablas, columnas, tipos, claves y obligatoriedad reales', async () => {
  const delDiagrama = [...MER.matchAll(/^ {2}([A-Z_]+) \{\n([\s\S]*?)^ {2}\}/gm)]
    .filter(([, tabla]) => tabla !== 'AUTH_USERS') // la administra Supabase
    .flatMap(([, tabla, cuerpo]) => cuerpo.trim().split('\n').map(linea => {
      const [, tipo, columna, claves = '', nota] = linea.match(/^\s*(\w+) (\w+)\s*([A-Z, ]*?)\s*"(.*)"$/)
      return `${tabla.toLowerCase()}.${columna} ${tipo} ${claves.replace(/\s/g, '')} ${claves.includes('PK') || /NOT NULL/.test(nota) ? 'obligatoria' : 'opcional'}`
    }))

  const db = await crearBase()
  const { rows } = await db.query(`
    select c.table_name || '.' || c.column_name || ' ' ||
      case c.data_type when 'timestamp with time zone' then 'timestamptz' else c.data_type end || ' ' ||
      concat_ws(',',
        case when exists (select 1 from pg_constraint k where k.conrelid = a.attrelid and k.contype = 'p' and a.attnum = any(k.conkey)) then 'PK' end,
        case when exists (select 1 from pg_constraint k where k.conrelid = a.attrelid and k.contype = 'f' and a.attnum = any(k.conkey)) then 'FK' end,
        case when exists (select 1 from pg_index i where i.indrelid = a.attrelid and i.indisunique and not i.indisprimary
          and i.indnkeyatts = 1 and i.indkey[0] = a.attnum) then 'UK' end)
      || ' ' || case c.is_nullable when 'NO' then 'obligatoria' else 'opcional' end as linea
    from information_schema.columns c
    join pg_attribute a on a.attrelid = ('public.' || c.table_name)::regclass and a.attname = c.column_name
    where c.table_schema = 'public'`)
  expect(delDiagrama.sort()).toEqual(rows.map(r => r.linea).sort())
  expect((await db.query("select count(*)::int as n from pg_constraint where contype = 'f' and connamespace = 'public'::regnamespace")).rows[0].n)
    .toBe(MER.match(/\|\|--/g).length)
}, 60000) // arrancar PostgreSQL tarda más si el equipo está ocupado
