import { useEffect, useState } from 'react'
import Aviso from './Aviso.jsx'

// Aviso discreto cuando el equipo se queda sin internet
export default function EstadoConexion() {
  const [enLinea, setEnLinea] = useState(() => navigator.onLine !== false)

  useEffect(() => {
    const conectado = () => setEnLinea(true)
    const desconectado = () => setEnLinea(false)
    window.addEventListener('online', conectado)
    window.addEventListener('offline', desconectado)
    return () => {
      window.removeEventListener('online', conectado)
      window.removeEventListener('offline', desconectado)
    }
  }, [])

  if (enLinea) return null
  return (
    <Aviso tipo="advertencia" icono="📴" className="aviso-franja">
      Sin conexión: puedes seguir practicando. Tus resultados se guardan y se envían cuando vuelva el internet.
    </Aviso>
  )
}
