import { describe, it, expect, vi, beforeEach } from 'vitest'
import { crearSupabaseFalso } from '../test/supabaseFalso.js'

// Supabase falso en lugar del real
let cliente
vi.mock('./conexion.js', () => ({
  HAY_SUPABASE: true,
  obtenerSupabase: async () => cliente,
}))

const {
  unirseAGrupo, obtenerGrupo, salirDelGrupo, enviarResultado, enviarPendientes,
  contarPendientes, datosParaEnviar, normalizarCodigo,
} = await import('./grupo.js')

const stats = {
  total: 2, correctas: 1, porcentaje: 50, config: { modo: 'examen' },
  respuestas: [
    { preguntaId: 201, prueba: 'Matemáticas', correcta: true, enunciado: 'no debe enviarse' },
    { preguntaId: 501, prueba: 'Inglés', correcta: false },
  ],
}

beforeEach(() => {
  cliente = crearSupabaseFalso({
    rpc: {
      grupo_por_codigo: ({ p_codigo }) => ({ data: p_codigo === 'K7M2QX' ? '11-A' : null, error: null }),
      enviar_resultado: { data: null, error: null },
    },
  })
})

describe('Unirse a un grupo', () => {
  it('normaliza el código', () => {
    expect(normalizarCodigo(' k7m-2qx ')).toBe('K7M2QX')
  })

  it('se une con un código válido y guarda la membresía', async () => {
    const res = await unirseAGrupo('k7m2qx', '  Ana   María  ')
    expect(res).toEqual({ ok: true, grupo: { codigo: 'K7M2QX', grupo: '11-A', estudiante: 'Ana María' } })
    expect(obtenerGrupo()).toMatchObject({ grupo: '11-A' })
  })

  it('rechaza un código que no existe', async () => {
    const res = await unirseAGrupo('ZZZZZZ', 'Ana')
    expect(res.ok).toBe(false)
    expect(res.error).toMatch(/no existe/)
    expect(obtenerGrupo()).toBeNull()
  })

  it('valida el nombre antes de consultar', async () => {
    const res = await unirseAGrupo('K7M2QX', 'A')
    expect(res.ok).toBe(false)
    expect(cliente.rpc).not.toHaveBeenCalled()
  })

  it('avisa si no hay conexión', async () => {
    cliente.rpc.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    const res = await unirseAGrupo('K7M2QX', 'Ana')
    expect(res).toMatchObject({ ok: false, error: expect.stringMatching(/conectar/) })
  })

  it('salir del grupo borra la membresía', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    salirDelGrupo()
    expect(obtenerGrupo()).toBeNull()
  })
})

describe('Enviar resultados', () => {
  it('solo envía nombre y resultados (no las preguntas)', () => {
    const datos = datosParaEnviar(stats, { codigo: 'K7M2QX', estudiante: 'Ana' })
    expect(datos).toEqual({
      p_codigo: 'K7M2QX', p_estudiante: 'Ana', p_total: 2, p_correctas: 1, p_porcentaje: 50,
      p_global: null, p_modo: 'examen',
      p_por_prueba: { 'Matemáticas': { correctas: 1, total: 1 }, 'Inglés': { correctas: 0, total: 1 } },
      p_por_habilidad: { 'mat-resolver': { correctas: 1, total: 1 }, 'ing-vocabulario': { correctas: 0, total: 1 } },
    })
    expect(JSON.stringify(datos)).not.toContain('no debe enviarse')
  })

  it('sin grupo no envía nada', async () => {
    expect(await enviarResultado(stats)).toBe('sin-grupo')
    expect(cliente.rpc).not.toHaveBeenCalled()
  })

  it('envía el resultado al grupo', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    expect(await enviarResultado(stats)).toBe('enviado')
    expect(cliente.rpc).toHaveBeenLastCalledWith('enviar_resultado', expect.objectContaining({ p_codigo: 'K7M2QX', p_estudiante: 'Ana' }))
  })

  it('sin internet queda pendiente y se envía después', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    cliente.rpc.mockRejectedValueOnce(new TypeError('Failed to fetch'))
    expect(await enviarResultado(stats)).toBe('pendiente')
    expect(contarPendientes()).toBe(1)

    expect(await enviarPendientes()).toBe(1)
    expect(contarPendientes()).toBe(0)
  })

  it('si el docente borró el grupo, avisa y no reintenta', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    cliente.rpc.mockResolvedValueOnce({ data: null, error: { code: 'P0002', message: 'Código de grupo no válido' } })
    expect(await enviarResultado(stats)).toBe('grupo-invalido')
    expect(contarPendientes()).toBe(0)
  })
})

describe('Integridad de los envíos', () => {
  const sinRed = () => cliente.rpc.mockRejectedValueOnce(new TypeError('Failed to fetch'))
  const pendientes = () => JSON.parse(localStorage.getItem('saber11.pendientes.v1') ?? '[]')

  it('cada resultado lleva una clave única, y es la misma al reintentar', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    sinRed()
    await enviarResultado(stats)
    const [{ p_clave: clave }] = pendientes()
    expect(clave).toMatch(/^[0-9a-f-]{36}$/)
    await enviarPendientes()
    expect(cliente.rpc).toHaveBeenLastCalledWith('enviar_resultado', expect.objectContaining({ p_clave: clave }))
  })

  it('no pierde un resultado que se agrega mientras se envían los pendientes', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    sinRed()
    await enviarResultado(stats)
    // Otra pestaña agrega uno justo durante el envío
    cliente.rpc.mockImplementationOnce(async () => {
      localStorage.setItem('saber11.pendientes.v1', JSON.stringify([...pendientes(), { p_clave: 'otra', p_codigo: 'K7M2QX' }]))
      return { data: null, error: null }
    })
    expect(await enviarPendientes()).toBe(1)
    expect(pendientes().map(p => p.p_clave)).toEqual(['otra'])
  })

  it('dos reintentos a la vez no envían dos veces lo mismo', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    sinRed()
    await enviarResultado(stats)
    cliente.rpc.mockClear()
    await Promise.all([enviarPendientes(), enviarPendientes()])
    expect(cliente.rpc).toHaveBeenCalledTimes(1)
  })

  it('si el servidor rechaza los datos, avisa y no insiste', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    cliente.rpc.mockResolvedValueOnce({ data: null, error: { code: '23514', message: 'check' } })
    expect(await enviarResultado(stats)).toBe('rechazado')
    expect(contarPendientes()).toBe(0)
  })

  it('si el servidor pide esperar (429), queda pendiente', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    cliente.rpc.mockResolvedValueOnce({ data: null, error: { code: 'PT429', message: 'x' } })
    expect(await enviarResultado(stats)).toBe('pendiente')
  })

  it('funciona con la base de datos anterior, sin clave de envío', async () => {
    await unirseAGrupo('K7M2QX', 'Ana')
    cliente.rpc.mockResolvedValueOnce({ data: null, error: { code: 'PGRST202', message: 'x' } })
    expect(await enviarResultado(stats)).toBe('enviado')
    expect(cliente.rpc.mock.lastCall[1]).not.toHaveProperty('p_clave')
  })
})
