// Copia y recuperación contra PostgreSQL real (PGlite), con el rol service_role.
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { crearBase, registrar } from '../supabase/pruebas/baseDePrueba.js'
import { comprobar, crearRespaldo, guardar, restaurar } from './respaldo-bd.js'

// Lo mínimo de supabase-js que usa el script, resuelto con SQL
function clienteDe(db) {
  const correr = (q, p = []) => db.transaction(async tx => {
    await tx.exec('set local role service_role')
    return { data: (await tx.query(q, p)).rows, error: null }
  }).catch(error => ({ data: null, error }))
  return {
    from: (tabla) => ({
      select: () => {
        let desde = null, limite = 0
        const q = {
          order: () => q, limit: n => { limite = n; return q }, gt: (_c, v) => { desde = v; return q },
          then: (ok, mal) => correr(`select to_jsonb(t) as f from public.${tabla} t where $1::uuid is null or id > $1 order by id limit ${limite}`, [desde])
            .then(r => (r.data ? { ...r, data: r.data.map(x => x.f) } : r)).then(ok, mal),
        }
        return q
      },
      upsert: (filas) => correr(`insert into public.${tabla} select * from jsonb_populate_recordset(null::public.${tabla}, $1) on conflict (id) do nothing`, [JSON.stringify(filas)]),
    }),
  }
}

let db, cliente, carpeta, respaldo
beforeAll(async () => {
  carpeta = await mkdtemp(join(tmpdir(), 'saberweb-'))
  db = await crearBase()
  cliente = clienteDe(db)
  const docente = await registrar(db, 'ana@colegio.edu.co', { nombre: 'Ana Ruiz' })
  await db.query("insert into public.grupos (docente_id, nombre) values ($1, '11-A')", [docente])
  // Más de una página de 1000
  await db.query(`insert into public.resultados (grupo_id, estudiante, total, correctas, porcentaje, por_prueba)
    select g.id, 'María Peña', 10, 5, 50, '{"Inglés":{"correctas":5,"total":10}}' from public.grupos g, generate_series(1, 2300)`)
  respaldo = await crearRespaldo(cliente)
}, 60000)
afterAll(() => rm(carpeta, { recursive: true, force: true }))

describe('respaldo de la base de datos', () => {
  it('copia todas las filas, aunque pasen de una página', () => {
    expect(respaldo.filas).toEqual({ perfiles: 1, grupos: 1, resultados: 2300 })
    expect(new Set(respaldo.tablas.resultados.map(r => r.id)).size).toBe(2300)
  })

  it('guarda un archivo completo y sin restos temporales', async () => {
    const archivo = await guardar(respaldo, carpeta)
    expect(comprobar(await readFile(archivo, 'utf8')).filas.resultados).toBe(2300)
    expect((await readdir(carpeta)).filter(f => f.endsWith('.tmp'))).toEqual([])
  })

  it('detecta copias alteradas, cortadas o ajenas', () => {
    const alterado = structuredClone(respaldo)
    alterado.tablas.resultados[0].correctas = 10
    expect(() => comprobar(JSON.stringify(alterado))).toThrow(/huella/)
    expect(() => comprobar(JSON.stringify(respaldo).slice(0, 500))).toThrow(/dañado/)
    expect(() => comprobar('{"formato":"otro"}')).toThrow(/no es una copia/)
  })

  it('recupera lo borrado sin tocar lo que existe', async () => {
    await db.exec("delete from public.grupos; update public.perfiles set nombre = 'Ana Gómez'")
    expect(await restaurar(cliente, respaldo)).toEqual({ perfiles: 0, grupos: 1, resultados: 2300 })
    const contar = async () => (await db.query('select count(*)::int as n from public.resultados')).rows[0].n
    expect(await contar()).toBe(0) // sin --aplicar no escribe

    await restaurar(cliente, respaldo, true)
    expect((await crearRespaldo(cliente)).tablas.resultados).toEqual(respaldo.tablas.resultados)
    expect((await crearRespaldo(cliente)).tablas.grupos).toEqual(respaldo.tablas.grupos)
    expect((await db.query('select nombre from public.perfiles')).rows[0].nombre).toBe('Ana Gómez') // el cambio posterior se conserva

    expect(await restaurar(cliente, respaldo, true)).toEqual({ perfiles: 0, grupos: 0, resultados: 0 }) // se puede repetir
  }, 30000)
})
