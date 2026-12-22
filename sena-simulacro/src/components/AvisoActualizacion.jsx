import { useEffect, useState } from 'react'
import Boton from './Boton.jsx'

// Cuando se publica una versión nueva, el service worker la descarga en segundo
// plano. Este aviso le ofrece al estudiante recargar para usarla de una vez.
export default function AvisoActualizacion() {
  const [hayNueva, setHayNueva] = useState(false)

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    // Solo es una actualización si ya había una versión controlando la página
    if (!navigator.serviceWorker.controller) return
    const alCambiar = () => setHayNueva(true)
    navigator.serviceWorker.addEventListener('controllerchange', alCambiar)
    return () => navigator.serviceWorker.removeEventListener('controllerchange', alCambiar)
  }, [])

  if (!hayNueva) return null
  return (
    <div className="aviso-actualizacion" role="status">
      <span>✨ Hay una versión nueva de SaberWeb SENA.</span>
      <Boton variante="acento" tamano="pequeno" onClick={() => window.location.reload()}>Actualizar</Boton>
      <Boton variante="claro" tamano="pequeno" onClick={() => setHayNueva(false)} aria-label="Cerrar aviso">✕</Boton>
    </div>
  )
}
