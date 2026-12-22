import { useEffect, useState } from 'react'
import { suscribirInstalacion, puedeInstalar, instalar, estaInstalada, esIOS, esAndroid } from '../utils/instalacion.js'
import Boton from './Boton.jsx'
import '../styles/InstalarApp.css'

// Botón "Instalar app" de la portada.
// - Chrome (Android/computador): abre la ventana de instalación.
// - iPhone/iPad: explica cómo agregarla desde Compartir.
// - Android sin aviso de Chrome: explica cómo hacerlo desde el menú.
export default function InstalarApp() {
  const [disponible, setDisponible] = useState(puedeInstalar)
  const [ayuda, setAyuda] = useState(false)
  const [instalada, setInstalada] = useState(estaInstalada)

  useEffect(() => suscribirInstalacion(() => setDisponible(puedeInstalar())), [])

  useEffect(() => {
    const alInstalar = () => setInstalada(true)
    window.addEventListener('appinstalled', alInstalar)
    return () => window.removeEventListener('appinstalled', alInstalar)
  }, [])

  if (instalada) return null

  const ios = esIOS()
  const android = esAndroid()
  // En computador sin aviso de Chrome (Firefox, o ya instalada) no se muestra nada
  if (!disponible && !ios && !android) return null

  const pulsar = async () => {
    if (disponible) {
      const resultado = await instalar()
      if (resultado === 'accepted') setInstalada(true)
    } else {
      setAyuda(a => !a)
    }
  }

  return (
    <div className="instalar-app">
      <Boton variante="claro" className="btn-instalar" onClick={pulsar} aria-expanded={disponible ? undefined : ayuda}>
        <span aria-hidden="true">📲</span> Instalar app
      </Boton>

      {ayuda && ios && (
        <div className="instalar-ayuda" role="note">
          <strong>Para instalarla en iPhone o iPad:</strong>
          <ol>
            <li>Abre esta página en <b>Safari</b>.</li>
            <li>Toca <b>Compartir</b> (el cuadro con la flecha hacia arriba).</li>
            <li>Elige <b>"Agregar a inicio"</b> y luego <b>Agregar</b>.</li>
          </ol>
        </div>
      )}

      {ayuda && android && (
        <div className="instalar-ayuda" role="note">
          <strong>Para instalarla en Android:</strong>
          <ol>
            <li>Abre esta página en <b>Chrome</b> (no dentro de WhatsApp o Facebook).</li>
            <li>Toca el menú <b>⋮</b> y elige <b>"Instalar app"</b> o <b>"Agregar a la pantalla principal" → Instalar</b>.</li>
            <li>Si se queda "instalando": en Xiaomi, Redmi o POCO activa en <b>Ajustes → Apps → Chrome → Otros permisos</b> la opción <b>"Accesos directos en pantalla de inicio"</b>. Busca también la app en el cajón de aplicaciones.</li>
          </ol>
        </div>
      )}
    </div>
  )
}
