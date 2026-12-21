import { useEffect, useRef, useState } from 'react'
import { obtenerPreferencias, guardarPreferencias, TAMANOS_TEXTO, NOMBRES_TAMANO, CLAVE_PREFERENCIAS } from '../utils/preferencias.js'
import { useDatos } from '../utils/useDatos.js'

const CLAVES = [CLAVE_PREFERENCIAS]

// Panel de accesibilidad: tamaño de texto, alto contraste y lectura en voz alta
export default function Ajustes({ onAtajos }) {
  const pref = useDatos(obtenerPreferencias, CLAVES)
  const [abierto, setAbierto] = useState(false)
  const panel = useRef(null)
  const boton = useRef(null)

  // Se cierra con Escape o al hacer clic fuera
  useEffect(() => {
    if (!abierto) return
    const alTeclear = (e) => {
      if (e.key === 'Escape') {
        setAbierto(false)
        boton.current?.focus()
      }
    }
    const alClic = (e) => {
      if (!panel.current?.contains(e.target) && !boton.current?.contains(e.target)) setAbierto(false)
    }
    window.addEventListener('keydown', alTeclear)
    window.addEventListener('mousedown', alClic)
    return () => {
      window.removeEventListener('keydown', alTeclear)
      window.removeEventListener('mousedown', alClic)
    }
  }, [abierto])

  return (
    <div className="ajustes">
      <button
        ref={boton}
        className="navbar-badge navbar-tema"
        onClick={() => setAbierto(a => !a)}
        aria-expanded={abierto}
        aria-controls="panel-ajustes"
        aria-label="Ajustes de accesibilidad"
        title="Ajustes de accesibilidad"
      >
        <span aria-hidden="true">⚙️</span>
      </button>
      {abierto && (
        <div className="ajustes-panel" id="panel-ajustes" ref={panel} role="group" aria-label="Ajustes de accesibilidad">
          <div className="ajustes-titulo">Ajustes</div>

          <fieldset className="ajustes-grupo">
            <legend>Tamaño del texto</legend>
            <div className="ajustes-opciones">
              {TAMANOS_TEXTO.map((t, i) => (
                <button
                  key={t}
                  type="button"
                  className={`ajustes-opcion ${pref.texto === t ? 'activo' : ''}`}
                  aria-pressed={pref.texto === t}
                  aria-label={NOMBRES_TAMANO[t]}
                  onClick={() => guardarPreferencias({ texto: t })}
                  style={{ fontSize: `${0.8 + i * 0.15}rem` }}
                >
                  A
                </button>
              ))}
            </div>
          </fieldset>

          <label className="ajustes-interruptor">
            <input type="checkbox" checked={pref.contraste} onChange={e => guardarPreferencias({ contraste: e.target.checked })} />
            <span>Alto contraste</span>
          </label>
          <label className="ajustes-interruptor">
            <input type="checkbox" checked={pref.voz} onChange={e => guardarPreferencias({ voz: e.target.checked })} />
            <span>Botón para escuchar las preguntas</span>
          </label>

          {onAtajos && (
            <button type="button" className="ajustes-enlace" onClick={() => { setAbierto(false); onAtajos() }}>
              ⌨️ Ver atajos de teclado <kbd>?</kbd>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
