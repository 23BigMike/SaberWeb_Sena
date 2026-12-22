// useFormulario.js — Comportamiento común de todos los formularios:
// valida al enviar, muestra el error en cada campo, lleva el foco al primero que
// falla y no deja enviar dos veces mientras se procesa.
import { useRef, useState } from 'react'

// validar(valores) → { campo: mensaje } ('' = válido)
export function useFormulario(iniciales, validar) {
  const [valores, setValores] = useState(iniciales)
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const ocupado = useRef(false)

  // Propiedades para <Campo {...campo('correo')} />
  const campo = (nombre, transformar = v => v) => ({
    name: nombre,
    value: valores[nombre],
    error: errores[nombre],
    onChange: e => fijar(nombre, transformar(e.target.value)),
  })

  const fijar = (nombre, valor) => {
    setValores(v => ({ ...v, [nombre]: valor }))
    setErrores(e => (e[nombre] ? { ...e, [nombre]: '' } : e))
  }

  const alEnviar = (accion) => async (e) => {
    e.preventDefault()
    if (ocupado.current) return
    const formulario = e.currentTarget
    const encontrados = validar(valores)
    setErrores(encontrados)
    const primero = Object.keys(encontrados).find(c => encontrados[c])
    if (primero) {
      formulario.elements.namedItem(primero)?.focus()
      return
    }
    ocupado.current = true
    setEnviando(true)
    try {
      await accion(valores)
    } finally {
      ocupado.current = false
      setEnviando(false)
    }
  }

  return {
    valores, errores, enviando, campo, fijar, alEnviar,
    ponerErrores: setErrores,
    reiniciar: () => { setValores(iniciales); setErrores({}) },
  }
}
