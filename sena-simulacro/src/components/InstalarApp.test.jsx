import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import InstalarApp from './InstalarApp.jsx'

const agenteOriginal = window.navigator.userAgent
const usarAgente = (ua) => Object.defineProperty(window.navigator, 'userAgent', { value: ua, configurable: true })

afterEach(() => usarAgente(agenteOriginal))

// Simula el aviso de Chrome "esta app se puede instalar"
function avisoDeChrome(outcome = 'accepted') {
  const e = new Event('beforeinstallprompt')
  e.prompt = vi.fn(async () => {})
  e.userChoice = Promise.resolve({ outcome })
  act(() => { window.dispatchEvent(e) })
  return e
}

describe('Botón Instalar app', () => {
  it('en computador sin aviso de Chrome no aparece', () => {
    render(<InstalarApp />)
    expect(screen.queryByRole('button', { name: /Instalar app/ })).not.toBeInTheDocument()
  })

  it('con el aviso de Chrome abre la ventana de instalación', async () => {
    render(<InstalarApp />)
    const aviso = avisoDeChrome('accepted')

    fireEvent.click(screen.getByRole('button', { name: /Instalar app/ }))
    expect(aviso.prompt).toHaveBeenCalledTimes(1)
    // Al aceptar, el botón desaparece
    await screen.findByText((_, el) => el === document.body && !el.querySelector('.btn-instalar'))
  })

  it('en Android sin aviso de Chrome muestra los pasos', () => {
    usarAgente('Mozilla/5.0 (Linux; Android 14; Redmi Note 12) Chrome/140 Mobile')
    render(<InstalarApp />)
    fireEvent.click(screen.getByRole('button', { name: /Instalar app/ }))
    expect(screen.getByText(/Accesos directos en pantalla de inicio/)).toBeInTheDocument()
  })

  it('en iPhone explica cómo agregarla desde Compartir', () => {
    usarAgente('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari/604.1')
    render(<InstalarApp />)
    fireEvent.click(screen.getByRole('button', { name: /Instalar app/ }))
    expect(screen.getByText(/Agregar a inicio/)).toBeInTheDocument()
  })
})
