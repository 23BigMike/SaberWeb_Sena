// useDatos.js — Hook que lee un dato guardado y se vuelve a leer cuando cambia.
// Así, si el estudiante guarda una pregunta en el simulacro, el banco y las
// estadísticas muestran el cambio sin recargar la página.
import { useEffect, useState } from 'react'
import { EVENTO_DATOS } from './almacenamiento.js'

export function useDatos(leerDato, claves = null) {
  const [valor, setValor] = useState(leerDato)

  useEffect(() => {
    const alCambiar = (e) => {
      const clave = e.detail?.clave ?? e.key
      if (!claves || !clave || claves.includes(clave)) setValor(leerDato())
    }
    window.addEventListener(EVENTO_DATOS, alCambiar)
    window.addEventListener('storage', alCambiar) // cambios hechos en otra pestaña
    return () => {
      window.removeEventListener(EVENTO_DATOS, alCambiar)
      window.removeEventListener('storage', alCambiar)
    }
  }, [leerDato, claves])

  return valor
}
