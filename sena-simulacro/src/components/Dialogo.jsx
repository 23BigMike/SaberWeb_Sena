import { useEffect, useRef } from 'react'

// Ventana modal accesible: atrapa el foco, se cierra con Escape y devuelve el foco al terminar
export default function Dialogo({ titulo, onCerrar, children, ancho = 520 }) {
  const caja = useRef(null)

  useEffect(() => {
    const anterior = document.activeElement
    const enfocables = () => [...caja.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
    enfocables()[0]?.focus()
    const alTeclear = (e) => {
      if (e.key === 'Escape') onCerrar()
      if (e.key === 'Tab') {
        const lista = enfocables()
        if (!lista.length) return
        const primero = lista[0]
        const ultimo = lista[lista.length - 1]
        if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus() }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus() }
      }
    }
    document.addEventListener('keydown', alTeclear)
    return () => {
      document.removeEventListener('keydown', alTeclear)
      anterior?.focus?.()
    }
  }, [onCerrar])

  return (
    <div className="dialogo-fondo" onMouseDown={e => { if (e.target === e.currentTarget) onCerrar() }}>
      <div className="dialogo" role="dialog" aria-modal="true" aria-labelledby="dialogo-titulo" ref={caja} style={{ maxWidth: ancho }}>
        <div className="dialogo-cabecera">
          <h2 id="dialogo-titulo">{titulo}</h2>
          <button type="button" className="dialogo-cerrar" onClick={onCerrar} aria-label="Cerrar">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}
