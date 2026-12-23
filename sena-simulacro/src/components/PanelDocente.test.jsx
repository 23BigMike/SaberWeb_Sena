import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, within, waitFor } from '@testing-library/react'
import { crearSupabaseFalso, SESION, PERFIL } from '../test/supabaseFalso.js'
import { resumirGrupo, resultadosACsv } from '../utils/resumenGrupo.js'

let cliente
vi.mock('../utils/conexion.js', () => ({
  HAY_SUPABASE: true,
  obtenerSupabase: async () => cliente,
}))

const { default: Panel } = await import('./PanelDocente.jsx')
const { useSesion, CLAVE_ACTIVIDAD, MINUTOS_INACTIVIDAD } = await import('../utils/useSesion.js')

// Igual que App: la sesión se obtiene una vez y se entrega al panel
function PanelDocente({ onVolver, seccion }) {
  return <Panel sesion={useSesion(true)} seccion={seccion} onSeccion={() => {}} onVolver={onVolver} />
}
const escribir = (etiqueta, value) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value } })
const pulsar = (name) => fireEvent.click(screen.getByRole('button', { name }))

const fila = (estudiante, porcentaje, extra = {}) => ({
  id: `${estudiante}-${porcentaje}-${Math.random()}`,
  estudiante, porcentaje, total: 10, correctas: porcentaje / 10, puntaje_global: null, modo: 'estudio',
  creado_en: '2026-12-01T15:00:00Z',
  por_prueba: { 'Matemáticas': { correctas: porcentaje / 10, total: 10 } },
  por_habilidad: { 'mat-resolver': { correctas: porcentaje / 10, total: 10 } },
  ...extra,
})

describe('Resumen del grupo', () => {
  const filas = [fila('Ana', 80, { puntaje_global: 400 }), fila('ana ', 60), fila('Beto', 30)]

  it('agrupa por estudiante (sin importar mayúsculas) y calcula promedios', () => {
    const r = resumirGrupo(filas)
    expect(r.simulacros).toBe(3)
    expect(r.estudiantes.map(e => [e.nombre, e.intentos, e.promedio, e.mejor])).toEqual([
      ['Ana', 2, 70, 80],
      ['Beto', 1, 30, 30],
    ])
    expect(r.estudiantes[0].mejorGlobal).toBe(400)
    expect(r.promedio).toBe(57)
    expect(r.promedioGlobal).toBe(400)
    expect(r.porPrueba['Matemáticas']).toEqual({ correctas: 17, total: 30 })
  })

  it('el CSV usa punto y coma y protege contra fórmulas de Excel', () => {
    const csv = resultadosACsv([fila('=HYPERLINK("x")', 50)])
    const [encabezado, datos] = csv.replace('﻿', '').split('\r\n')
    expect(encabezado.split(';')[1]).toBe('Estudiante')
    expect(datos).toContain(`"'=HYPERLINK(""x"")"`)
  })
})

describe('Panel docente', () => {
  it('sin sesión muestra el inicio de sesión y traduce los errores', async () => {
    cliente = crearSupabaseFalso()
    render(<PanelDocente onVolver={() => {}} />)

    fireEvent.change(await screen.findByLabelText('Correo'), { target: { value: 'profe@colegio.edu.co' } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: 'secreto123' } })
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByText('Correo o contraseña incorrectos.')).toBeInTheDocument()
  })

  it('al crear cuenta pide confirmar el correo', async () => {
    cliente = crearSupabaseFalso()
    render(<PanelDocente onVolver={() => {}} />)

    fireEvent.click(await screen.findByRole('tab', { name: 'Crear cuenta' }))
    fireEvent.change(screen.getByLabelText('Correo'), { target: { value: 'profe@colegio.edu.co' } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: 'secreto123' } })
    escribir('Nombre completo', '  Ana   Ruiz ')
    escribir('Confirmar contraseña', 'secreto123')
    fireEvent.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByText(/Te enviamos un correo a profe@colegio.edu.co/)).toBeInTheDocument()
    expect(cliente.auth.signUp).toHaveBeenCalledWith(expect.objectContaining({
      options: { emailRedirectTo: expect.stringMatching(/\?docente$/), data: { nombre: 'Ana Ruiz' } },
    }))
  })

  it('con sesión muestra los grupos, el código y los resultados', async () => {
    cliente = crearSupabaseFalso({
      sesion: SESION,
      tablas: {
        grupos: { data: [{ id: 'g1', nombre: '11-A', codigo: 'K7M2QX', creado_en: '2026-12-01T00:00:00Z' }], error: null },
        resultados: { data: [fila('Ana', 80), fila('Beto', 40)], error: null },
      },
    })
    render(<PanelDocente onVolver={() => {}} />)

    expect(await screen.findByText('K7M2QX')).toBeInTheDocument()
    expect(screen.getByText(/profe@colegio.edu.co/)).toBeInTheDocument()
    expect(await screen.findByText('Estudiantes', { selector: 'h3' })).toBeInTheDocument()

    const tabla = screen.getByRole('table')
    expect(within(tabla).getByRole('rowheader', { name: 'Ana' })).toBeInTheDocument()
    expect(within(tabla).getByRole('rowheader', { name: 'Beto' })).toBeInTheDocument()
    expect(screen.getByText('Promedio de aciertos').parentElement).toHaveTextContent('60%')
  })
})

const GRUPO = { id: 'g1', nombre: '11-A', codigo: 'K7M2QX', creado_en: '2026-12-01T00:00:00Z' }

describe('Formularios del docente', () => {
  it('no envía un registro incompleto o inválido, y explica cada error', async () => {
    cliente = crearSupabaseFalso()
    render(<PanelDocente onVolver={() => {}} />)
    fireEvent.click(await screen.findByRole('tab', { name: 'Crear cuenta' }))
    pulsar('Crear cuenta')
    expect(screen.getAllByText('Este campo es obligatorio.')).toHaveLength(4)
    expect(screen.getByLabelText('Nombre completo')).toHaveFocus()

    escribir('Nombre completo', '123')
    escribir('Correo', 'profe@colegio')
    escribir('Contraseña', 'corta1')
    escribir('Confirmar contraseña', 'otra')
    pulsar('Crear cuenta')
    expect(screen.getByLabelText('Nombre completo')).toHaveAccessibleDescription(/empezar con una letra/)
    expect(screen.getByLabelText('Correo')).toHaveAccessibleDescription('Ingresa un correo electrónico válido.')
    expect(screen.getByLabelText('Contraseña')).toHaveAccessibleDescription(/al menos 8 caracteres/)
    expect(screen.getByLabelText('Confirmar contraseña')).toHaveAccessibleDescription('Las contraseñas no coinciden.')
    expect(screen.getByLabelText('Correo')).toHaveAttribute('aria-invalid', 'true')
    expect(cliente.auth.signUp).not.toHaveBeenCalled()
  })

  it('un docente con una contraseña anterior de 6 caracteres puede entrar', async () => {
    cliente = crearSupabaseFalso()
    render(<PanelDocente onVolver={() => {}} />)
    await screen.findByLabelText('Correo')
    escribir('Correo', 'profe@colegio.edu.co')
    escribir('Contraseña', 'abcdef')
    pulsar('Entrar')
    await screen.findByText('Correo o contraseña incorrectos.')
    expect(cliente.auth.signInWithPassword).toHaveBeenCalledTimes(1)
  })

  it('nunca muestra el mensaje interno del servidor', async () => {
    cliente = crearSupabaseFalso({ sesion: SESION, tablas: { grupos: { data: null, error: { code: '42P01', message: 'relation "public.grupos" does not exist' } } } })
    render(<PanelDocente onVolver={() => {}} />)
    expect(await screen.findByText(/Ocurrió un error/)).toBeInTheDocument()
    expect(screen.queryByText(/relation/)).not.toBeInTheDocument()
  })

  it('no permite crear un grupo vacío ni repetido', async () => {
    const pedidos = []
    cliente = crearSupabaseFalso({ sesion: SESION, tablas: {
      grupos: (p) => { pedidos.push(p.accion); return p.accion === 'insert' ? { data: null, error: { code: '23505', message: 'x' } } : { data: [GRUPO], error: null } },
    } })
    render(<PanelDocente onVolver={() => {}} />)
    await screen.findByText('K7M2QX')
    pulsar('+ Crear grupo')
    expect(screen.getByLabelText('Nombre del nuevo grupo')).toHaveAccessibleDescription('Este campo es obligatorio.')
    escribir('Nombre del nuevo grupo', ' 11-a ')
    pulsar('+ Crear grupo')
    expect(screen.getByText('Ya tienes un grupo con ese nombre.')).toBeInTheDocument()
    expect(pedidos).not.toContain('insert')
    // Si lo creó en otra pestaña, lo detecta la base de datos y se explica igual
    escribir('Nombre del nuevo grupo', '11-B')
    pulsar('+ Crear grupo')
    expect(await screen.findByText('Ya tienes un grupo con ese nombre.')).toBeInTheDocument()
    expect(pedidos).toContain('insert')
  })

  it('cambia el nombre, y la contraseña solo con la actual', async () => {
    cliente = crearSupabaseFalso({ sesion: SESION, tablas: {
      perfiles: (p) => ({ data: [{ ...PERFIL, ...(p.valores ?? {}) }], error: null }),
    } })
    render(<PanelDocente onVolver={() => {}} seccion="cuenta" />)
    await screen.findByLabelText('Nombre completo')
    escribir('Nombre completo', 'Ana Gómez')
    pulsar('Guardar nombre')
    expect(await screen.findByText('Nombre actualizado.')).toBeInTheDocument()
    expect(screen.getByText('Ana Gómez')).toBeInTheDocument()

    escribir('Contraseña actual', 'equivocada1')
    escribir('Contraseña nueva', 'nuevaClave9')
    escribir('Confirmar contraseña nueva', 'nuevaClave9')
    pulsar('Cambiar contraseña')
    expect(await screen.findByText('La contraseña actual no es correcta.')).toBeInTheDocument()
    expect(cliente.auth.updateUser).not.toHaveBeenCalled()

    cliente.auth.signInWithPassword.mockResolvedValueOnce({ error: null })
    pulsar('Cambiar contraseña')
    expect(await screen.findByText('Contraseña actualizada.')).toBeInTheDocument()
    expect(cliente.auth.updateUser).toHaveBeenCalledWith({ password: 'nuevaClave9' })
  })
})

describe('Permisos y sesión', () => {
  it('una cuenta suspendida no entra al panel', async () => {
    cliente = crearSupabaseFalso({ sesion: SESION, tablas: { perfiles: { data: [{ ...PERFIL, activo: false }], error: null } } })
    render(<PanelDocente onVolver={() => {}} />)
    expect(await screen.findByRole('alert')).toHaveTextContent(/No tienes permisos.*suspendida/)
    expect(cliente.from).not.toHaveBeenCalledWith('grupos')
  })

  it('una cuenta sin perfil no entra al panel', async () => {
    cliente = crearSupabaseFalso({ sesion: SESION, tablas: { perfiles: { data: [], error: null } } })
    render(<PanelDocente onVolver={() => {}} />)
    expect(await screen.findByRole('alert')).toHaveTextContent('Tu cuenta no tiene un perfil asignado.')
    expect(cliente.from).not.toHaveBeenCalledWith('grupos')
  })

  it('funciona con la base de datos anterior, que no tenía perfiles', async () => {
    cliente = crearSupabaseFalso({ sesion: SESION, tablas: {
      perfiles: { data: null, error: { code: 'PGRST205', message: 'x' } }, grupos: { data: [GRUPO], error: null },
    } })
    render(<PanelDocente onVolver={() => {}} />)
    expect(await screen.findByText('K7M2QX')).toBeInTheDocument()
    expect(screen.getByText('profe')).toBeInTheDocument()
  })

  it('con el correo y la contraseña correctos entra a su panel', async () => {
    cliente = crearSupabaseFalso({ tablas: { grupos: { data: [GRUPO], error: null } } })
    cliente.auth.signInWithPassword.mockImplementationOnce(async () => {
      cliente.auth.onAuthStateChange.mock.calls.forEach(([avisar]) => avisar('SIGNED_IN', SESION))
      return { data: { session: SESION }, error: null }
    })
    render(<PanelDocente onVolver={() => {}} />)
    await screen.findByLabelText('Correo')
    escribir('Correo', ' profe@colegio.edu.co ')
    escribir('Contraseña', 'secreto123')
    pulsar('Entrar')
    expect(await screen.findByText('K7M2QX')).toBeInTheDocument()
    expect(screen.getByText('Ana Ruiz')).toBeInTheDocument()
    expect(cliente.auth.signInWithPassword).toHaveBeenCalledWith({ email: 'profe@colegio.edu.co', password: 'secreto123' })
  })

  it('al cerrar sesión vuelve al formulario de acceso', async () => {
    cliente = crearSupabaseFalso({ sesion: SESION })
    render(<PanelDocente onVolver={() => {}} />)
    fireEvent.click(await screen.findByRole('button', { name: 'Cerrar sesión' }))
    expect(await screen.findByRole('button', { name: 'Entrar' })).toBeInTheDocument()
    expect(cliente.auth.signOut).toHaveBeenCalledWith({ scope: 'global' })
  })

  it('cierra la sesión si estuvo inactiva, aunque se haya cerrado el navegador', async () => {
    localStorage.setItem(CLAVE_ACTIVIDAD, JSON.stringify(Date.now() - (MINUTOS_INACTIVIDAD + 1) * 60000))
    cliente = crearSupabaseFalso({ sesion: SESION })
    render(<PanelDocente onVolver={() => {}} />)
    expect(await screen.findByText(/pasaron 30 minutos sin actividad/)).toBeInTheDocument()
    expect(cliente.auth.signOut).toHaveBeenCalledWith({ scope: 'local' })
    await waitFor(() => expect(localStorage.getItem(CLAVE_ACTIVIDAD)).toBeNull()) // la próxima sesión no nace vencida
  })

  it('pide todos los resultados por páginas de 1000', async () => {
    const todas = Array.from({ length: 1500 }, (_, i) => ({ ...fila('Ana', 80), id: String(i) }))
    cliente = crearSupabaseFalso({ sesion: SESION, tablas: {
      grupos: { data: [GRUPO], error: null }, resultados: (p) => ({ data: todas.slice(p.desde, p.hasta + 1), error: null }),
    } })
    render(<PanelDocente onVolver={() => {}} />)
    expect((await screen.findByText('Simulacros', { selector: 'span' })).parentElement).toHaveTextContent('1500')
  })
})
