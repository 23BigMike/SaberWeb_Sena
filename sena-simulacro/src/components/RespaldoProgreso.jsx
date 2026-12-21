import { useRef, useState } from 'react'
import { descargarRespaldo, importarRespaldo } from '../utils/respaldo.js'

// Botones para descargar el progreso en un archivo y recuperarlo en otro equipo
export default function RespaldoProgreso({ hayHistorial = true, onImportado }) {
  const entrada = useRef(null)
  const [mensaje, setMensaje] = useState(null) // { tipo: 'ok' | 'error', texto }

  const alElegirArchivo = async (e) => {
    const archivo = e.target.files?.[0]
    e.target.value = ''
    if (!archivo) return
    try {
      const { importados, total, historial } = importarRespaldo(await archivo.text())
      setMensaje({ tipo: 'ok', texto: `Se importaron ${importados} simulacros. Ahora tienes ${total} en tu historial.` })
      onImportado?.(historial)
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.message })
    }
  }

  return (
    <div className="respaldo">
      {hayHistorial && (
        <button type="button" className="btn-borrar" onClick={descargarRespaldo}>
          ⬇️ Descargar mi progreso
        </button>
      )}
      <button type="button" className="btn-borrar" onClick={() => entrada.current?.click()}>
        ⬆️ Importar progreso
      </button>
      <input
        ref={entrada}
        type="file"
        accept="application/json,.json"
        className="sr-only"
        tabIndex={-1}
        aria-label="Archivo de respaldo del progreso"
        onChange={alElegirArchivo}
      />
      {mensaje && (
        <p className={`respaldo-mensaje ${mensaje.tipo}`} role="status">{mensaje.texto}</p>
      )}
    </div>
  )
}
