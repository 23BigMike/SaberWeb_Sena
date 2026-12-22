import { useRef, useState } from 'react'
import { descargarRespaldo, importarRespaldo } from '../utils/respaldo.js'
import { validarArchivoRespaldo } from '../utils/validaciones.js'
import Aviso from './Aviso.jsx'
import Boton from './Boton.jsx'

// Botones para descargar el progreso en un archivo y recuperarlo en otro equipo
export default function RespaldoProgreso({ hayHistorial = true }) {
  const entrada = useRef(null)
  const [mensaje, setMensaje] = useState(null) // { tipo: 'exito' | 'error', texto }

  const alElegirArchivo = async (e) => {
    const archivo = e.target.files?.[0]
    e.target.value = ''
    if (!archivo) return
    const invalido = validarArchivoRespaldo(archivo)
    if (invalido) {
      setMensaje({ tipo: 'error', texto: invalido })
      return
    }
    try {
      const { importados, total } = importarRespaldo(await archivo.text())
      setMensaje({ tipo: 'exito', texto: `Se importaron ${importados} simulacros. Ahora tienes ${total} en tu historial.` })
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.message })
    }
  }

  return (
    <div className="respaldo">
      {hayHistorial && (
        <Boton tamano="pequeno" onClick={descargarRespaldo}>
          ⬇️ Descargar mi progreso
        </Boton>
      )}
      <Boton tamano="pequeno" onClick={() => entrada.current?.click()}>
        ⬆️ Importar progreso
      </Boton>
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
        <Aviso tipo={mensaje.tipo} className="respaldo-aviso">{mensaje.texto}</Aviso>
      )}
    </div>
  )
}
