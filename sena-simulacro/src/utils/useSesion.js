// useSesion.js — Quién inició sesión, con qué perfil, y cuándo vence la sesión.
// App lo usa una sola vez y reparte el resultado a la barra superior y al panel.
import { useCallback, useEffect, useState } from 'react'
import { HAY_SUPABASE, obtenerSupabase } from './conexion.js'
import { obtenerPerfil } from './docente.js'
import { traducirError } from './validaciones.js'
import { leer, escribir, borrar } from './almacenamiento.js'
import { hayRecuperacionPendiente, leerEnlace, recordarRecuperacion } from './enlaceCorreo.js'

export const CLAVE_ACTIVIDAD = 'saber11.actividadDocente.v1'
export const MINUTOS_INACTIVIDAD = 30
const LIMITE_MS = MINUTOS_INACTIVIDAD * 60 * 1000
const REVISAR_CADA_MS = 30 * 1000
const ENLACE_VENCIDO = 'El enlace del correo venció o ya se usó. Si olvidaste tu contraseña, pide un enlace nuevo.'

// Supabase guarda la sesión en localStorage. Mirar si existe evita descargar la
// librería a los estudiantes, que no tienen cuenta.
function haySesionGuardada() {
  try {
    return Object.keys(localStorage).some(c => /^sb-.+-auth-token$/.test(c))
  } catch {
    return false
  }
}

// necesaria: true cuando la pantalla actual exige saber quién es (panel docente)
export function useSesion(necesaria = false) {
  const [supabase, setSupabase] = useState(null)
  const [sesion, setSesion] = useState(undefined) // undefined = sin comprobar; null = nadie
  const [datos, setDatos] = useState({ perfil: null, error: '' })
  const [enlace] = useState(leerEnlace) // si la app se abrió desde un correo
  const [aviso, setAviso] = useState(enlace === 'vencido' ? ENLACE_VENCIDO : '')
  const [recuperando, setRecuperando] = useState(() => enlace === 'recuperar' || hayRecuperacionPendiente())
  const [activar] = useState(haySesionGuardada)
  const conectar = HAY_SUPABASE && (necesaria || activar || Boolean(enlace) || Boolean(supabase))

  useEffect(() => {
    if (!enlace) return
    // Quien llega desde el correo acaba de demostrar quién es: no hereda el reloj de una sesión vieja
    borrar(CLAVE_ACTIVIDAD)
    if (enlace === 'recuperar') recordarRecuperacion(true)
    // Los datos de un enlace vencido no sirven; los de uno válido los lee y borra Supabase
    if (enlace === 'vencido') window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [enlace])

  const terminarRecuperacion = useCallback(() => {
    recordarRecuperacion(false)
    setRecuperando(false)
  }, [])

  useEffect(() => {
    if (!conectar) return
    let vigente = true
    let cancelar = () => {}
    obtenerSupabase().then(cliente => {
      if (!vigente) return
      setSupabase(cliente)
      cliente.auth.getSession().then(({ data }) => { if (vigente) setSesion(data.session) })
      const { data } = cliente.auth.onAuthStateChange((_evento, s) => {
        if (!vigente) return
        setSesion(s)
        if (!s) terminarRecuperacion()
      })
      cancelar = () => data.subscription.unsubscribe()
    }).catch(() => { if (vigente) setSesion(null) }) // no se pudo descargar la librería
    return () => { vigente = false; cancelar() }
  }, [conectar, terminarRecuperacion])

  const usuario = sesion?.user ?? null
  const id = usuario?.id

  // Perfil de quien inició sesión (solo cuando cambia la persona, no al renovar el token)
  const [intento, setIntento] = useState(0)
  useEffect(() => {
    if (!supabase || !usuario) return
    let vigente = true
    obtenerPerfil(supabase, usuario).then(
      perfil => { if (vigente) setDatos({ id, perfil, error: perfil ? '' : 'Tu cuenta no tiene un perfil asignado.' }) },
      error => { if (vigente) setDatos({ id, perfil: null, error: traducirError(error) }) },
    )
    return () => { vigente = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- usuario cambia de referencia en cada renovación
  }, [supabase, id, intento])

  const cerrarSesion = useCallback(async (motivo = '') => {
    // Por inactividad solo se cierra este equipo; al salir a mano, todos
    const { error } = await supabase.auth.signOut({ scope: motivo ? 'local' : 'global' })
    // Sin internet no se pueden cerrar los demás equipos, pero en este se cierra igual
    if (error) await supabase.auth.signOut({ scope: 'local' })
    setSesion(null)
    setAviso(motivo)
  }, [supabase])

  // Sin sesión no debe quedar la marca de actividad: la siguiente nacería vencida
  useEffect(() => {
    if (sesion === null) borrar(CLAVE_ACTIVIDAD)
  }, [sesion])

  // Cierre por inactividad. La marca se guarda para que también valga si se cierra
  // el navegador, y para que todas las pestañas compartan el mismo reloj.
  useEffect(() => {
    if (!id) return
    const ultima = () => leer(CLAVE_ACTIVIDAD, null, Number.isFinite)
    const marcar = () => { if (Date.now() - (ultima() ?? 0) > REVISAR_CADA_MS / 2) escribir(CLAVE_ACTIVIDAD, Date.now()) }
    const vencida = () => ultima() !== null && Date.now() - ultima() >= LIMITE_MS
    const vencer = () => cerrarSesion(`Cerramos tu sesión porque pasaron ${MINUTOS_INACTIVIDAD} minutos sin actividad.`)
    const revisar = () => { if (vencida()) vencer() }
    const alUsar = () => (vencida() ? vencer() : marcar())

    if (vencida()) vencer()
    else marcar()
    const reloj = setInterval(revisar, REVISAR_CADA_MS)
    window.addEventListener('pointerdown', alUsar)
    window.addEventListener('keydown', alUsar)
    document.addEventListener('visibilitychange', revisar)
    return () => {
      clearInterval(reloj)
      window.removeEventListener('pointerdown', alUsar)
      window.removeEventListener('keydown', alUsar)
      document.removeEventListener('visibilitychange', revisar)
    }
  }, [id, cerrarSesion])

  const propio = id && datos.id === id // evita mostrar por un instante el perfil anterior
  return {
    supabase,
    usuario,
    perfil: propio ? datos.perfil : null,
    error: propio ? datos.error : '',
    // Hay una sesión guardada o se necesita, y todavía no se sabe de quién es
    cargando: conectar && (sesion === undefined || Boolean(id && !propio)),
    aviso,
    recuperando: Boolean(recuperando && usuario), // abrió el enlace y le falta escribir la contraseña nueva
    terminarRecuperacion,
    cerrarSesion,
    reintentar: useCallback(() => setIntento(n => n + 1), []),
    actualizarPerfil: useCallback((perfil) => setDatos(d => ({ ...d, perfil })), []),
  }
}
