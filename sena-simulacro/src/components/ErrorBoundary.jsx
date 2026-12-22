import { Component } from 'react'
import { AUTOR } from '../data/autor.js'
import Boton from './Boton.jsx'

// Si alguna pantalla falla, se muestra un mensaje amable en lugar de una página en blanco.
// El historial del estudiante no se pierde: está guardado en el navegador.
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('[SaberWeb SENA] Error inesperado:', error, info?.componentStack)
  }

  reiniciar = () => {
    this.setState({ error: null })
    this.props.onReiniciar?.()
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="container-simulacro error-pantalla" role="alert">
        <div className="error-icono" aria-hidden="true">⚠️</div>
        <h2>Algo salió mal</h2>
        <p>Ocurrió un error inesperado. Tu progreso está a salvo en este navegador.</p>
        <Boton variante="acento" tamano="grande" onClick={this.reiniciar}>Volver al inicio</Boton>
        <p className="error-autor">SaberWeb SENA · {AUTOR.nombre}</p>
      </div>
    )
  }
}
