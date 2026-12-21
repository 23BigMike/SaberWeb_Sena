import { useState } from 'react'
import Dialogo from './Dialogo.jsx'
import { AUTOR, PROYECTO } from '../data/autor.js'
import { marcarBienvenidaVista } from '../utils/primeraVisita.js'

const PASOS = [
  { icono: '🎓', titulo: `Bienvenido a ${PROYECTO.nombre}`, texto: 'Practica las 5 pruebas del Saber 11° con 600 preguntas explicadas. No necesitas cuenta: tu progreso se guarda en este navegador.' },
  { icono: '🚀', titulo: 'Elige cómo practicar', texto: 'Haz un simulacro rápido de 10 preguntas, el simulacro completo tipo ICFES de 50 preguntas, el reto del día o arma tu propia práctica.' },
  { icono: '📊', titulo: 'Aprende de tus errores', texto: 'Revisa la explicación de cada respuesta, guarda las preguntas difíciles con ⭐, usa el repaso inteligente y sigue tu avance en Estadísticas.' },
]

// Recorrido corto la primera vez que se abre la aplicación
export default function Bienvenida({ onCerrar }) {
  const [paso, setPaso] = useState(0)
  const cerrar = () => {
    marcarBienvenidaVista()
    onCerrar()
  }
  const p = PASOS[paso]
  const ultimo = paso === PASOS.length - 1

  return (
    <Dialogo titulo={p.titulo} onCerrar={cerrar} ancho={460}>
      <div className="bienvenida">
        <div className="bienvenida-icono" aria-hidden="true">{p.icono}</div>
        <p>{p.texto}</p>
        <div className="bienvenida-puntos" aria-label={`Paso ${paso + 1} de ${PASOS.length}`}>
          {PASOS.map((_, i) => <span key={i} className={i === paso ? 'activo' : ''} />)}
        </div>
        <div className="bienvenida-acciones">
          {!ultimo && <button type="button" className="btn-borrar" onClick={cerrar}>Saltar</button>}
          <button type="button" className="btn-start-main bienvenida-siguiente" onClick={() => (ultimo ? cerrar() : setPaso(paso + 1))}>
            {ultimo ? '¡Empezar a practicar!' : 'Siguiente →'}
          </button>
        </div>
        <p className="bienvenida-autor">Desarrollado por {AUTOR.nombre}</p>
      </div>
    </Dialogo>
  )
}
