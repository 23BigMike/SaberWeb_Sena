import { useEffect, useState } from 'react'
import { EVENTO_FALLO } from '../utils/almacenamiento.js'
import Aviso from './Aviso.jsx'
import Boton from './Boton.jsx'

// Si el navegador no deja guardar (sin espacio, modo privado), el estudiante debe
// saberlo antes de perder su progreso.
export default function AvisoAlmacenamiento() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const alFallar = () => setVisible(true)
    window.addEventListener(EVENTO_FALLO, alFallar)
    return () => window.removeEventListener(EVENTO_FALLO, alFallar)
  }, [])

  if (!visible) return null
  return (
    <div className="container-simulacro">
      <Aviso tipo="error">
        El navegador no permitió guardar tu progreso. Libera espacio o sal del modo privado, y descarga
        tu progreso desde “Mis estadísticas” para no perderlo.{' '}
        <Boton variante="texto" onClick={() => setVisible(false)}>Entendido</Boton>
      </Aviso>
    </div>
  )
}
