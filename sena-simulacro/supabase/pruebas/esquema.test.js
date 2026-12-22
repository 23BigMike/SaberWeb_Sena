// Pruebas del backend: ejecuta esquema.sql en un PostgreSQL real y comprueba
// validaciones, permisos por rol, integridad y actualización desde la versión 5.
import { describe, it, expect, beforeAll, beforeEach } from 'vitest'
import { crearBase, comoAnonimo, comoDocente, registrar, enviar, ESQUEMA, ESQUEMA_V5 } from './baseDePrueba.js'
import { datosParaEnviar } from '../../src/utils/grupo.js'
import { validarNombre } from '../../src/utils/validaciones.js'
import { HABILIDADES, habilidadDe } from '../../src/data/habilidades.js'
import { PRUEBAS } from '../../src/data/pruebas.js'
import questions from '../../src/data/questions.js'

let db, ana, beto, grupo
const CLAVE = '11111111-1111-4111-8111-111111111111'

// Resultado válido: 1 de 2 en Matemáticas
const valido = (extra = {}) => ({
  p_codigo: grupo.codigo, p_estudiante: 'María Peña', p_total: 2, p_correctas: 1, p_porcentaje: 50, p_global: null, p_modo: 'estudio',
  p_por_prueba: { 'Matemáticas': { correctas: 1, total: 2 } },
  p_por_habilidad: { 'mat-resolver': { correctas: 1, total: 2 } },
  ...extra,
})
const contar = async (tabla) => (await db.query(`select count(*)::int as n from public.${tabla}`)).rows[0].n
const crearGrupo = (docente, nombre) => comoDocente(db, docente, 'insert into public.grupos (nombre) values ($1) returning *', [nombre])

beforeAll(async () => {
  db = await crearBase()
}, 60000)

beforeEach(async () => {
  await db.exec('delete from auth.users')
  ana = await registrar(db, 'ana@colegio.edu.co', { nombre: 'Ana  Ruiz' })
  beto = await registrar(db, 'beto@colegio.edu.co')
  grupo = (await crearGrupo(ana, '11-A')).filas[0]
})

describe('perfiles y roles', () => {
  it('cada cuenta nueva recibe su perfil de docente, con el nombre validado', async () => {
    const raro = await registrar(db, '1@x.co', { nombre: '<script>' })
    const { rows } = await db.query('select id, nombre, rol, activo from public.perfiles')
    const de = id => rows.find(p => p.id === id)
    expect(de(ana)).toMatchObject({ nombre: 'Ana Ruiz', rol: 'docente', activo: true })
    expect(de(beto).nombre).toBe('beto')
    expect(de(raro).nombre).toBe('Docente')
  })

  it('cada usuario ve solo su perfil', async () => {
    const r = await comoDocente(db, ana, 'select id from public.perfiles')
    expect(r.filas).toEqual([{ id: ana }])
  })

  it('puede cambiar su nombre, pero no su rol ni reactivarse, ni el nombre de otro', async () => {
    expect((await comoDocente(db, ana, "update public.perfiles set nombre = 'Ana Gómez' where id = $1", [ana])).afectadas).toBe(1)
    expect((await comoDocente(db, ana, "update public.perfiles set nombre = 'Otro Nombre' where id = $1", [beto])).afectadas).toBe(0)
    expect((await comoDocente(db, ana, 'update public.perfiles set activo = true')).codigo).toBe('42501')
    expect((await comoDocente(db, ana, "update public.perfiles set rol = 'docente'")).codigo).toBe('42501')
    expect((await comoDocente(db, ana, "update public.perfiles set nombre = '   ' where id = $1", [ana])).codigo).toBe('23514')
  })

  it('una cuenta suspendida pierde el acceso a grupos y resultados al instante', async () => {
    await enviar(db, valido())
    await db.query('update public.perfiles set activo = false where id = $1', [ana])
    expect((await comoDocente(db, ana, 'select * from public.grupos')).filas).toEqual([])
    expect((await comoDocente(db, ana, 'select * from public.resultados')).filas).toEqual([])
    expect((await crearGrupo(ana, '11-B')).codigo).toBe('42501')
    expect((await comoDocente(db, ana, 'delete from public.grupos')).afectadas).toBe(0)
    // Sí puede leer su perfil, para que la app le explique por qué
    expect((await comoDocente(db, ana, 'select activo from public.perfiles')).filas).toEqual([{ activo: false }])
  })
})

describe('permisos del docente', () => {
  it('no puede ver, editar ni borrar grupos o resultados de otro docente', async () => {
    await enviar(db, valido())
    expect((await comoDocente(db, beto, 'select * from public.grupos')).filas).toEqual([])
    expect((await comoDocente(db, beto, 'select * from public.resultados')).filas).toEqual([])
    expect((await comoDocente(db, beto, "update public.grupos set nombre = 'Robado' where id = $1", [grupo.id])).afectadas).toBe(0)
    expect((await comoDocente(db, beto, 'delete from public.grupos where id = $1', [grupo.id])).afectadas).toBe(0)
    expect((await comoDocente(db, beto, 'delete from public.resultados')).afectadas).toBe(0)
    expect(await contar('resultados')).toBe(1)
  })

  it('no puede crear grupos a nombre de otro, elegir el código ni inventar resultados', async () => {
    expect((await comoDocente(db, beto, "insert into public.grupos (nombre, docente_id) values ('X', $1)", [ana])).codigo).toBe('42501')
    expect((await comoDocente(db, beto, "insert into public.grupos (nombre, codigo) values ('X', 'AAAA')")).codigo).toBe('42501')
    expect((await comoDocente(db, ana, 'update public.grupos set docente_id = $1', [beto])).codigo).toBe('42501')
    expect((await comoDocente(db, ana, 'update public.resultados set porcentaje = 100')).codigo).toBe('42501')
    expect((await comoDocente(db, ana, "insert into public.resultados (grupo_id, estudiante, total, correctas, porcentaje) values ($1, 'Ana', 1, 1, 100)", [grupo.id])).codigo).toBe('42501')
  })

  it('valida el nombre del grupo y no permite repetirlo', async () => {
    expect((await crearGrupo(ana, '11-a')).codigo).toBe('23505')
    for (const malo of ['', '   ', ' 11-B', '<b>11</b>', 'x'.repeat(61)]) {
      expect((await crearGrupo(ana, malo)).codigo, malo).toBe('23514')
    }
    expect((await crearGrupo(beto, '11-A')).filas).toHaveLength(1) // otro docente sí puede usarlo
  })

  it('el código se genera con 6 caracteres sin letras confusas', async () => {
    expect(grupo.codigo).toMatch(/^[A-HJ-NP-Z2-9]{6}$/)
  })
})

describe('permisos del estudiante (sin cuenta)', () => {
  it('no puede leer ni escribir ninguna tabla', async () => {
    for (const tabla of ['perfiles', 'grupos', 'resultados']) {
      expect((await comoAnonimo(db, `select * from public.${tabla}`)).codigo).toBe('42501')
      expect((await comoAnonimo(db, `delete from public.${tabla}`)).codigo).toBe('42501')
    }
    expect((await comoAnonimo(db, "insert into public.grupos (nombre) values ('X')")).codigo).toBe('42501')
  })

  it('solo puede ejecutar grupo_por_codigo y enviar_resultado', async () => {
    const { rows } = await db.query(`select proname from pg_proc
      where pronamespace = 'public'::regnamespace and has_function_privilege('anon', oid, 'execute') order by 1`)
    expect(rows.map(r => r.proname)).toEqual(['enviar_resultado', 'grupo_por_codigo'])
  })

  it('consulta el nombre del grupo con el código y nada más', async () => {
    const r = await comoAnonimo(db, 'select public.grupo_por_codigo($1) as nombre', [grupo.codigo.toLowerCase()])
    expect(r.filas).toEqual([{ nombre: '11-A' }])
    expect((await comoAnonimo(db, "select public.grupo_por_codigo($1) as nombre", ["' or 1=1 --"])).filas).toEqual([{ nombre: null }])
  })
})

describe('validación de los resultados enviados', () => {
  it('guarda un resultado válido y el docente lo recupera igual', async () => {
    expect((await enviar(db, valido({ p_estudiante: '  María   Peña ' }))).codigo).toBeUndefined()
    const { filas } = await comoDocente(db, ana, 'select * from public.resultados')
    expect(filas).toHaveLength(1)
    expect(filas[0]).toMatchObject({ estudiante: 'María Peña', total: 2, correctas: 1, porcentaje: 50, por_prueba: { 'Matemáticas': { correctas: 1, total: 2 } } })
  })

  it.each([
    ['código inexistente', { p_codigo: 'ZZZZZZ' }, 'P0002'],
    ['nombre vacío', { p_estudiante: '   ' }, '23514'],
    ['nombre nulo', { p_estudiante: null }, '23502'],
    ['nombre con etiquetas HTML', { p_estudiante: '<img src=x>' }, '23514'],
    ['nombre de 61 caracteres', { p_estudiante: 'a'.repeat(61) }, '23514'],
    ['total fuera de rango', { p_total: 0 }, '23514'],
    ['más correctas que preguntas', { p_correctas: 3 }, '23514'],
    ['porcentaje alterado', { p_porcentaje: 100 }, '23514'],
    ['puntaje global sin las 5 pruebas', { p_global: 500 }, '23514'],
    ['modo desconocido', { p_modo: 'trampa' }, '23514'],
    ['aciertos que no suman el total', { p_por_prueba: { 'Matemáticas': { correctas: 1, total: 1 } } }, '23514'],
    ['prueba inexistente', { p_por_prueba: { Magia: { correctas: 1, total: 2 } } }, '23514'],
    ['aciertos con texto', { p_por_prueba: { 'Matemáticas': { correctas: '1', total: 2 } } }, '23514'],
    ['aciertos negativos', { p_por_prueba: { 'Matemáticas': { correctas: -1, total: 2 } } }, '23514'],
    ['lista en vez de objeto', { p_por_prueba: JSON.stringify([1, 2]) }, '23514'],
    ['campos adicionales', { p_por_prueba: { 'Matemáticas': { correctas: 1, total: 2, nota: 'x' } } }, '23514'],
    ['habilidad con formato inválido', { p_por_habilidad: { 'DROP TABLE': { correctas: 1, total: 2 } } }, '23514'],
  ])('rechaza: %s', async (_caso, cambio, codigo) => {
    expect((await enviar(db, valido(cambio))).codigo).toBe(codigo)
    expect(await contar('resultados')).toBe(0)
  })

  it('trata los intentos de inyección SQL como texto', async () => {
    await enviar(db, valido({ p_estudiante: "Ana'); drop table resultados;--" }))
    expect(await contar('grupos')).toBe(1)
  })

  it('rechaza un puntaje global que no corresponde a los aciertos', async () => {
    const porPrueba = Object.fromEntries(Object.keys(PRUEBAS).map(p => [p, { correctas: 1, total: 2 }]))
    const base = { p_total: 10, p_correctas: 5, p_porcentaje: 50, p_por_prueba: porPrueba, p_por_habilidad: {} }
    expect((await enviar(db, valido({ ...base, p_global: 500 }))).codigo).toBe('23514')
    expect((await enviar(db, valido({ ...base, p_global: null }))).codigo).toBe('23514')
    expect((await enviar(db, valido({ ...base, p_global: 250 }))).codigo).toBeUndefined()
  })

  it('acepta todo lo que calcula la app (misma regla en los dos lados)', async () => {
    const rechazados = []
    for (let i = 0; i < 150; i++) {
      const cantidad = [5, 10, 20, 30, 40, 50][i % 6]
      const respuestas = Array.from({ length: cantidad }, (_, k) => {
        const q = questions[(i * 97 + k * 131) % questions.length]
        return { preguntaId: q.id, prueba: q.prueba, correcta: (i * k + i + k) % 3 !== 0 }
      })
      const correctas = respuestas.filter(r => r.correcta).length
      const datos = datosParaEnviar(
        { total: cantidad, correctas, porcentaje: Math.round((correctas / cantidad) * 100), respuestas },
        { codigo: grupo.codigo, estudiante: `Estudiante ${i}` })
      const r = await enviar(db, datos)
      if (r.codigo) rechazados.push({ datos, r })
    }
    expect(rechazados).toEqual([])
    // Todas las habilidades del banco cumplen el patrón de la base de datos
    for (const clave of Object.keys(HABILIDADES)) expect(clave).toMatch(/^(lc|mat|soc|cn|ing)-[a-z]{1,30}$/)
    expect(questions.every(q => habilidadDe(q.id))).toBe(true)
  })

  it('la regla del nombre es la misma en la app y en la base de datos', async () => {
    for (const nombre of ['Ana', 'Pérez, José', "O'Neill", 'Núñez-Díaz', 'Ana 2', 'A', '12', '1Ana', 'Ana<', 'A1', 'Al', 'Ana-', 'M. Ángel', '😀😀', 'x'.repeat(60), 'x'.repeat(61)]) {
      const { rows } = await db.query('select public.nombre_valido($1) as ok', [nombre])
      expect(rows[0].ok, nombre).toBe(validarNombre(nombre) === '')
    }
  })
})

describe('integridad y concurrencia', () => {
  it('un mismo envío repetido se guarda una sola vez', async () => {
    const r = await Promise.all([1, 2, 3].map(() => enviar(db, valido({ p_clave: CLAVE }))))
    expect(r.every(x => !x.codigo)).toBe(true)
    expect(await contar('resultados')).toBe(1)
  })

  it('las copias anteriores de la app, sin clave de envío, siguen funcionando', async () => {
    const d = valido()
    const r = await comoAnonimo(db, `select public.enviar_resultado(p_codigo => $1, p_estudiante => $2, p_total => 2, p_correctas => 1,
      p_porcentaje => 50, p_global => null, p_modo => 'estudio', p_por_prueba => $3, p_por_habilidad => $4)`,
    [d.p_codigo, d.p_estudiante, d.p_por_prueba, d.p_por_habilidad])
    expect(r.codigo).toBeUndefined()
    expect(await contar('resultados')).toBe(1)
  })

  it('frena los envíos masivos de un mismo estudiante', async () => {
    for (let i = 0; i < 30; i++) expect((await enviar(db, valido())).codigo).toBeUndefined()
    expect((await enviar(db, valido())).codigo).toBe('PT429')
    expect((await enviar(db, valido({ p_estudiante: 'Otra Persona' }))).codigo).toBeUndefined()
  })

  it('al borrar un grupo se borran sus resultados, y al borrar la cuenta, todo lo suyo', async () => {
    await enviar(db, valido())
    await comoDocente(db, ana, 'delete from public.grupos where id = $1', [grupo.id])
    expect(await contar('resultados')).toBe(0)
    await crearGrupo(ana, '10-B')
    await db.query('delete from auth.users where id = $1', [ana])
    expect(await contar('grupos')).toBe(0)
    expect(await contar('perfiles')).toBe(1)
  })
})

describe('actualización desde la versión 5', () => {
  it('conserva los datos, crea los perfiles y se puede repetir', async () => {
    const vieja = await crearBase(ESQUEMA_V5)
    const profe = await registrar(vieja, 'profe@colegio.edu.co')
    const g = (await comoDocente(vieja, profe, "insert into public.grupos (nombre) values ('11-A') returning *")).filas[0]
    // Dato que la versión 5 aceptaba y la 6 no: se conserva
    const insertar = `insert into public.resultados (grupo_id, estudiante, total, correctas, porcentaje) values ($1, 'Ana', 10, 2, 100)`
    await vieja.query(insertar, [g.id])
    const antes = await vieja.query('select id, grupo_id, estudiante, porcentaje, creado_en from public.resultados')

    await vieja.exec(ESQUEMA)
    await vieja.exec(ESQUEMA)

    const despues = await vieja.query('select id, grupo_id, estudiante, porcentaje, creado_en from public.resultados')
    expect(despues.rows).toEqual(antes.rows)
    expect((await vieja.query('select nombre, rol from public.perfiles')).rows).toEqual([{ nombre: 'profe', rol: 'docente' }])
    expect((await comoDocente(vieja, profe, 'select codigo from public.grupos')).filas).toEqual([{ codigo: g.codigo }])
    await expect(vieja.query(insertar, [g.id])).rejects.toMatchObject({ code: '23514' })
    // No queda la función anterior: solo hay una versión de enviar_resultado
    expect((await vieja.query("select 1 from pg_proc where proname = 'enviar_resultado'")).rows).toHaveLength(1)
  }, 60000)

  it('si ya había grupos con el mismo nombre, no falla ni los cambia', async () => {
    const vieja = await crearBase(ESQUEMA_V5)
    const profe = await registrar(vieja, 'profe@colegio.edu.co')
    for (let i = 0; i < 2; i++) await comoDocente(vieja, profe, "insert into public.grupos (nombre) values ('11-A')")
    await vieja.exec(ESQUEMA)
    expect((await vieja.query('select nombre from public.grupos')).rows).toHaveLength(2)
  }, 60000)
})
