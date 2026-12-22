// "Olvidé mi contraseña": pedir el enlace, abrirlo desde el correo y guardar la nueva.
import { StrictMode } from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { cleanup, render, screen, fireEvent, waitFor } from '@testing-library/react'
import { crearSupabaseFalso, SESION } from '../test/supabaseFalso.js'
import { CLAVE_ACTIVIDAD } from '../utils/useSesion.js'

let cliente
vi.mock('../utils/conexion.js', () => ({ HAY_SUPABASE: true, obtenerSupabase: async () => cliente }))
const { default: App } = await import('../App.jsx')

const escribir = (etiqueta, value) => fireEvent.change(screen.getByLabelText(etiqueta), { target: { value } })
const pulsar = (name) => fireEvent.click(screen.getByRole('button', { name }))
const abrir = (url) => { window.history.replaceState(null, '', url); render(<App />) }
const ENLACE = '#access_token=abc&refresh_token=def&token_type=bearer&type=recovery'
const titulo = () => screen.findByRole('heading', { name: 'Crea una contraseña nueva' })

beforeEach(() => { cliente = crearSupabaseFalso() })

describe('Pedir el enlace', () => {
  const irARecuperar = async () => {
    abrir('/?pagina=docente')
    fireEvent.click(await screen.findByRole('button', { name: '¿Olvidaste tu contraseña?' }))
  }

  it('valida el correo antes de enviar y no pide contraseña', async () => {
    await irARecuperar()
    expect(screen.queryByLabelText('Contraseña')).not.toBeInTheDocument()
    pulsar('Enviar enlace')
    expect(screen.getByLabelText('Correo')).toHaveAccessibleDescription('Este campo es obligatorio.')
    escribir('Correo', 'profe@colegio')
    pulsar('Enviar enlace')
    expect(screen.getByLabelText('Correo')).toHaveAccessibleDescription('Ingresa un correo electrónico válido.')
    expect(cliente.auth.resetPasswordForEmail).not.toHaveBeenCalled()
  })

  it('envía el enlace sin revelar si la cuenta existe', async () => {
    await irARecuperar()
    escribir('Correo', ' profe@colegio.edu.co ')
    pulsar('Enviar enlace')
    expect(await screen.findByText(/^Si profe@colegio.edu.co tiene una cuenta/)).toBeInTheDocument()
    expect(cliente.auth.resetPasswordForEmail).toHaveBeenCalledWith('profe@colegio.edu.co', { redirectTo: expect.stringMatching(/\?docente$/) })
    pulsar('← Volver a iniciar sesión')
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeInTheDocument()
  })

  it('avisa si pidió demasiados correos, sin el mensaje interno', async () => {
    cliente.auth.resetPasswordForEmail.mockResolvedValue({ error: { code: 'over_email_send_rate_limit', message: 'For security purposes…' } })
    await irARecuperar()
    escribir('Correo', 'profe@colegio.edu.co')
    pulsar('Enviar enlace')
    expect(await screen.findByText(/Ya pediste un correo hace poco/)).toBeInTheDocument()
  })
})

describe('Abrir el enlace del correo', () => {
  beforeEach(() => { cliente = crearSupabaseFalso({ sesion: SESION }) })

  it('pide la contraseña nueva, la guarda y cierra las demás sesiones', async () => {
    abrir(`/?docente${ENLACE}`)
    await titulo()
    expect(screen.queryByLabelText('Contraseña actual')).not.toBeInTheDocument()

    escribir('Contraseña nueva', 'corta1')
    escribir('Confirmar contraseña nueva', 'otra')
    pulsar('Guardar contraseña')
    expect(screen.getByLabelText('Contraseña nueva')).toHaveAccessibleDescription(/al menos 8 caracteres/)
    expect(screen.getByLabelText('Confirmar contraseña nueva')).toHaveAccessibleDescription('Las contraseñas no coinciden.')
    expect(cliente.auth.updateUser).not.toHaveBeenCalled()

    escribir('Contraseña nueva', 'nueva2026')
    escribir('Confirmar contraseña nueva', 'nueva2026')
    pulsar('Guardar contraseña')
    expect(await screen.findByText(/Contraseña actualizada/)).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Mis grupos' })).toBeInTheDocument()
    expect(cliente.auth.updateUser).toHaveBeenCalledWith({ password: 'nueva2026' })
    expect(cliente.auth.signOut).toHaveBeenCalledWith({ scope: 'others' })
  })

  it('funciona aunque Supabase lleve a la portada en vez del panel', async () => {
    abrir(`/${ENLACE}`)
    expect(await titulo()).toBeInTheDocument()
  })

  it('no borra los datos del enlace antes de que Supabase los lea', async () => {
    window.history.replaceState(null, '', `/?docente${ENLACE}`)
    let alConectar = ''
    cliente.auth.getSession.mockImplementation(async () => {
      alConectar ||= window.location.hash
      return { data: { session: SESION } }
    })
    render(<StrictMode><App /></StrictMode>) // como en desarrollo: efectos dos veces
    await titulo()
    expect(alConectar).toBe(ENLACE)
  })

  it('al volver al inicio la dirección cambia, aunque Supabase la haya limpiado', async () => {
    abrir(`/?pagina=docente${ENLACE}`)
    await titulo()
    fireEvent.popState(window) // lo que ocurre cuando Supabase quita los datos del enlace
    pulsar('← Volver al inicio')
    await waitFor(() => expect(window.location.search).toBe(''))
  })

  it('si se recarga la página sigue pidiendo la contraseña, hasta que cancela', async () => {
    abrir(`/?docente${ENLACE}`)
    await titulo()
    cleanup()
    abrir('/?pagina=docente') // Supabase ya borró los datos del enlace
    await titulo()

    pulsar('Cancelar y cerrar sesión')
    expect(await screen.findByRole('button', { name: 'Entrar' })).toBeInTheDocument()
    cleanup()
    abrir('/?pagina=docente')
    expect(await screen.findByRole('tab', { name: 'Mis grupos' })).toBeInTheDocument()
  })

  it('una sesión vieja y vencida en el equipo no cierra la del enlace', async () => {
    localStorage.setItem(CLAVE_ACTIVIDAD, JSON.stringify(Date.now() - 24 * 60 * 60 * 1000))
    abrir(`/?docente${ENLACE}`)
    await titulo()
    expect(cliente.auth.signOut).not.toHaveBeenCalled()
  })

  it('si el servidor rechaza la contraseña lo explica y deja reintentar', async () => {
    cliente.auth.updateUser.mockResolvedValue({ error: { code: 'same_password', message: 'New password should be different' } })
    abrir(`/?docente${ENLACE}`)
    await titulo()
    escribir('Contraseña nueva', 'nueva2026')
    escribir('Confirmar contraseña nueva', 'nueva2026')
    pulsar('Guardar contraseña')
    expect(await screen.findByText('La contraseña nueva debe ser distinta de la actual.')).toBeInTheDocument()
    expect(cliente.auth.signOut).not.toHaveBeenCalled()
  })

  it('el enlace para confirmar una cuenta nueva abre el panel, no el cambio de contraseña', async () => {
    abrir('/?docente#access_token=abc&type=signup')
    expect(await screen.findByRole('tab', { name: 'Mis grupos' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Crea una contraseña nueva' })).not.toBeInTheDocument()
  })
})

it('un enlace vencido lo explica y limpia la dirección', async () => {
  abrir('/#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid')
  expect(await screen.findByText(/El enlace del correo venció o ya se usó/)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: '¿Olvidaste tu contraseña?' })).toBeInTheDocument()
  await waitFor(() => expect(window.location.hash).toBe(''))
})
