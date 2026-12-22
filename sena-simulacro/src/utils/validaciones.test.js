import { describe, it, expect } from 'vitest'
import {
  validarNombre, validarCodigo, validarCorreo, validarClaveNueva, validarNombreGrupo, validarArchivoRespaldo,
  esConteo, traducirError, MENSAJES,
} from './validaciones.js'
import { puede } from './permisos.js'

describe('validaciones de formularios', () => {
  it.each([
    [validarNombre, ['Ana', 'José Núñez', 'Pérez, Ana', "O'Neill", 'Jose\u0301'], ['', '   ', 'A', '12', '<b>Ana</b>', '@na', 'a'.repeat(61)]],
    [validarCodigo, ['K7M2', 'K7M2QX'], ['', 'abc', 'K7', 'K7M2QX K7M2', 'A'.repeat(13)]],
    [validarCorreo, ['a@b.co', ' profe@colegio.edu.co '], ['', '  ', 'profe', 'profe@', 'profe@colegio', 'a b@c.co', 'a@b..co', '@b.co']],
    [validarClaveNueva, ['secreto123', 'ñandúes99'], ['', 'corta1', 'solamenteletras', '1234567890', 'a1'.repeat(40)]],
    [validarNombreGrupo, ['11-A', 'Matemáticas (tarde)', '9°'], ['', '  ', '<11>', 'a'.repeat(61)]],
  ])('%o acepta lo válido y rechaza lo inválido', (validar, buenos, malos) => {
    for (const v of buenos) expect(validar(v), v).toBe('')
    for (const v of malos) expect(validar(v), JSON.stringify(v)).not.toBe('')
  })

  it('no permite repetir el nombre de un grupo, sin importar mayúsculas ni espacios', () => {
    expect(validarNombreGrupo(' 11-a ', [{ nombre: '11-A' }])).toMatch(/Ya tienes/)
  })

  it('revisa el archivo de respaldo antes de leerlo', () => {
    expect(validarArchivoRespaldo({ name: 'progreso.json', size: 500 })).toBe('')
    expect(validarArchivoRespaldo({ name: 'foto.png', size: 500 })).toMatch(/\.json/)
    expect(validarArchivoRespaldo({ name: 'a.json', size: 0 })).toMatch(/vacío/)
    expect(validarArchivoRespaldo({ name: 'a.json', size: 5e6 })).toMatch(/2 MB/)
  })

  it('un conteo de aciertos debe ser posible', () => {
    expect(esConteo({ correctas: 0, total: 1 })).toBe(true)
    for (const s of [null, {}, { correctas: 2, total: 1 }, { correctas: -1, total: 1 }, { correctas: 0, total: 0 }, { correctas: '1', total: 2 }]) {
      expect(esConteo(s)).toBe(false)
    }
  })

  it('traduce los errores conocidos y oculta los internos', () => {
    expect(traducirError({ code: '42501', message: 'permission denied for table grupos' })).toBe(MENSAJES.sinPermiso)
    expect(traducirError({ code: '23505', message: 'duplicate key' })).toBe(MENSAJES.repetido)
    expect(traducirError(new TypeError('Failed to fetch'))).toMatch(/internet/)
    expect(traducirError({ message: 'select * from auth.users' })).toBe('Ocurrió un error. Inténtalo de nuevo.')
    expect(traducirError(null)).toBe('Ocurrió un error. Inténtalo de nuevo.')
  })
})

describe('permisos por rol', () => {
  const docente = { rol: 'docente', activo: true }
  it('cada rol solo puede lo suyo', () => {
    expect(puede(null, 'practicar')).toBe(true)
    expect(puede(null, 'administrar-grupos')).toBe(false)
    expect(puede(docente, 'administrar-grupos')).toBe(true)
    expect(puede({ ...docente, activo: false }, 'administrar-grupos')).toBe(false)
    expect(puede({ rol: 'inventado', activo: true }, 'administrar-grupos')).toBe(false)
  })
})
