// El usuario y su rol se ven en toda la aplicación, con cada perfil.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { crearSupabaseFalso, SESION } from '../test/supabaseFalso.js'
import { CLAVE_GRUPO } from '../utils/grupo.js'

let cliente
const obtenerSupabase = vi.fn(async () => cliente)
vi.mock('../utils/conexion.js', () => ({ HAY_SUPABASE: true, obtenerSupabase: () => obtenerSupabase() }))

const { default: App } = await import('../App.jsx')
const identidad = (patron) => screen.findByRole('button', { name: patron })
const iniciarSesion = () => {
  localStorage.setItem('sb-prueba-auth-token', '{}') // lo que deja Supabase en el navegador
  cliente = crearSupabaseFalso({ sesion: SESION })
}

beforeEach(() => {
  obtenerSupabase.mockClear()
  cliente = crearSupabaseFalso()
})

describe('Identidad del usuario', () => {
  it('sin cuenta ni grupo aparece como invitado con rol Estudiante, sin descargar Supabase', async () => {
    render(<App />)
    expect(await identidad(/Usuario: Invitado\. Rol: Estudiante/)).toBeInTheDocument()
    expect(obtenerSupabase).not.toHaveBeenCalled()
  })

  it('el estudiante de un grupo ve su nombre y su grupo, también durante el simulacro', async () => {
    localStorage.setItem(CLAVE_GRUPO, JSON.stringify({ codigo: 'K7M2QX', grupo: '11-A', estudiante: 'María Peña' }))
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Comenzar Simulacro/ }))
    fireEvent.click(await identidad(/Usuario: María Peña\. Rol: Estudiante/))
    expect(screen.getByRole('group', { name: 'Opciones de la cuenta' })).toHaveTextContent('Grupo 11-A')
    expect(screen.queryByRole('button', { name: 'Cerrar sesión' })).not.toBeInTheDocument()
  })

  it('el docente ve su nombre y rol en todas las páginas', async () => {
    iniciarSesion()
    render(<App />)
    expect(await identidad(/Usuario: Ana Ruiz\. Rol: Docente/)).toBeInTheDocument()
    for (const pagina of ['Banco de preguntas', 'Mis estadísticas', 'Acerca del proyecto']) {
      fireEvent.click(screen.getAllByRole('button', { name: pagina })[0])
      expect(await identidad(/Usuario: Ana Ruiz\. Rol: Docente/)).toBeInTheDocument()
    }
  })

  it('desde el menú abre su cuenta y cierra la sesión', async () => {
    iniciarSesion()
    render(<App />)
    fireEvent.click(await identidad(/Ana Ruiz/))
    fireEvent.click(screen.getByRole('button', { name: /Mi cuenta/ }))
    expect(await screen.findByLabelText('Contraseña actual')).toBeInTheDocument()

    fireEvent.click(await identidad(/Ana Ruiz/))
    fireEvent.click(screen.getAllByRole('button', { name: 'Cerrar sesión' })[0])
    expect(await identidad(/Usuario: Invitado/)).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: 'Entrar' })).toBeInTheDocument()
  })

  it('abrir la dirección del panel sin sesión lleva al inicio de sesión', async () => {
    window.history.replaceState(null, '', '/?pagina=docente')
    render(<App />)
    expect(await screen.findByRole('button', { name: 'Entrar' })).toBeInTheDocument()
    expect(cliente.from).not.toHaveBeenCalled()
  })
})

describe('Unirse a un grupo', () => {
  it('exige código, nombre y autorización antes de consultar al servidor', async () => {
    cliente = crearSupabaseFalso({ rpc: { grupo_por_codigo: { data: '11-A', error: null } } })
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Unirme a un grupo' }))
    fireEvent.click(screen.getByRole('button', { name: 'Unirme' }))
    expect(screen.getAllByText('Este campo es obligatorio.')).toHaveLength(2)
    expect(screen.getByText(/Debes aceptar la autorización/)).toBeInTheDocument()
    expect(cliente.rpc).not.toHaveBeenCalled()

    fireEvent.change(screen.getByLabelText('Código del grupo'), { target: { value: 'k7m-2qx' } })
    fireEvent.change(screen.getByLabelText('Tu nombre completo'), { target: { value: 'María Peña' } })
    fireEvent.click(screen.getByRole('checkbox', { name: /Autorizo/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Unirme' }))
    expect(await identidad(/Usuario: María Peña/)).toBeInTheDocument()
    expect(cliente.rpc).toHaveBeenCalledWith('grupo_por_codigo', { p_codigo: 'K7M2QX' })
  })
})
