import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import Quiz from './components/Quiz.jsx'
import Result from './components/Result.jsx'
import Footer from './components/Footer.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import AvisoAlmacenamiento from './components/AvisoAlmacenamiento.jsx'
import AvisoActualizacion from './components/AvisoActualizacion.jsx'
import EstadoConexion from './components/EstadoConexion.jsx'
import Bienvenida from './components/Bienvenida.jsx'
import { debeMostrarBienvenida } from './utils/primeraVisita.js'
import AyudaAtajos from './components/AyudaAtajos.jsx'
import questions from './data/questions.js'
import { guardarIntento } from './utils/historial.js'
import { obtenerEnCurso, borrarEnCurso } from './utils/enCurso.js'
import { registrarRespuestas, obtenerSeguimiento, seleccionInteligente } from './utils/seguimiento.js'
import { obtenerMarcadas } from './utils/marcadas.js'
import { aplicarPreferencias } from './utils/preferencias.js'
import { preguntasDelDia, guardarReto } from './utils/retoDiario.js'
import { CONFIG_ESTANDAR, CONFIG_COMPLETO } from './data/pruebas.js'
import { HAY_SUPABASE } from './utils/conexion.js'
import { useSesion } from './utils/useSesion.js'
import { hayRecuperacionPendiente, leerEnlace } from './utils/enlaceCorreo.js'
import { obtenerGrupo, enviarResultado, enviarPendientes } from './utils/grupo.js'
import './App.css'

// El panel docente se descarga solo cuando se abre
const PanelDocente = lazy(() => import('./components/PanelDocente.jsx'))
// Páginas secundarias: también se descargan solo cuando se abren
const BancoPreguntas = lazy(() => import('./components/BancoPreguntas.jsx'))
const AcercaDe = lazy(() => import('./components/AcercaDe.jsx'))
const Estadisticas = lazy(() => import('./components/Estadisticas.jsx'))
const GuiaExamen = lazy(() => import('./components/GuiaExamen.jsx'))

// Páginas que tienen su propia dirección (?pagina=...) y funcionan con
// los botones "atrás" y "adelante" del navegador
const PAGINAS_CON_URL = ['banco', 'acerca', 'estadisticas', 'guia', 'docente']
// El simulacro y los resultados no se pueden abrir desde una dirección:
// si el estudiante vuelve a ellos con "atrás", regresa a la portada.
const URL_DE_PAGINA = { quiz: 'simulacro', result: 'resultados' }

function paginaDeUrl() {
  const busqueda = new URLSearchParams(window.location.search)
  // Se abre el panel docente al volver del correo de confirmación (?docente)
  // o de un enlace para cambiar la contraseña
  if (HAY_SUPABASE && (busqueda.has('docente') || leerEnlace() || hayRecuperacionPendiente())) return 'docente'
  const pedida = busqueda.get('pagina')
  if (pedida === 'docente' && !HAY_SUPABASE) return 'home'
  return PAGINAS_CON_URL.includes(pedida) ? pedida : 'home'
}

// Dirección para una página, conservando otros datos (por ejemplo ?grupo=CODIGO)
function urlDePagina(pagina) {
  const busqueda = new URLSearchParams(window.location.search)
  busqueda.delete('docente')
  const valor = URL_DE_PAGINA[pagina] ?? (PAGINAS_CON_URL.includes(pagina) ? pagina : null)
  if (valor) busqueda.set('pagina', valor)
  else busqueda.delete('pagina')
  const texto = busqueda.toString()
  return `${window.location.pathname}${texto ? `?${texto}` : ''}`
}

export default function App() {
  // 'home' | 'quiz' | 'result' | 'docente' | 'banco' | 'acerca' | 'estadisticas' | 'guia'
  const [pagina, setPagina] = useState(paginaDeUrl)
  // Estado del envío del resultado al docente: null | 'enviando' | 'enviado' | 'pendiente' | 'grupo-invalido'
  const [envio, setEnvio] = useState(null)
  const [estadisticas, setEstadisticas] = useState(null)
  const [config, setConfig] = useState(CONFIG_ESTANDAR)
  // null = simulacro normal; un arreglo = repaso de esas preguntas
  const [preguntasRepaso, setPreguntasRepaso] = useState(null)
  // Simulacro sin terminar guardado en el navegador (para "Continuar")
  const [enCurso, setEnCurso] = useState(obtenerEnCurso)
  const [reanudar, setReanudar] = useState(null)
  // Cambia en cada intento para que el simulacro empiece de cero
  const [intento, setIntento] = useState(0)
  // Ventanas: bienvenida (primera visita) y ayuda de atajos (tecla ?)
  const [bienvenida, setBienvenida] = useState(debeMostrarBienvenida)
  const [atajos, setAtajos] = useState(false)
  // Quién inició sesión (docente) y sección abierta de su panel: 'grupos' | 'cuenta'
  const sesion = useSesion(pagina === 'docente')
  const [seccionDocente, setSeccionDocente] = useState('grupos')
  const paginaEnUrl = useRef(pagina) // última página reflejada en la dirección

  const abrirQuiz = () => {
    setIntento(n => n + 1)
    setPagina('quiz')
  }

  // Empezar un simulacro nuevo reemplaza al que estuviera sin terminar
  const iniciarSimulacro = (nuevaConfig = config) => {
    borrarEnCurso()
    setConfig(nuevaConfig)
    setPreguntasRepaso(null)
    setReanudar(null)
    abrirQuiz()
  }

  // Practicar un grupo fijo de preguntas (errores, guardadas, resultados del banco…)
  // cfg.tipo === 'reto' marca el reto del día
  const practicarPreguntas = (preguntas, cfg = CONFIG_ESTANDAR) => {
    if (!preguntas?.length) return
    borrarEnCurso()
    setConfig(cfg)
    setPreguntasRepaso(preguntas)
    setReanudar(null)
    abrirQuiz()
  }
  const repasarErrores = (preguntas) => practicarPreguntas(preguntas)

  // Reto del día: 5 preguntas (una por prueba), iguales para todos ese día
  const empezarReto = () => practicarPreguntas(preguntasDelDia(questions), { ...CONFIG_ESTANDAR, tipo: 'reto' })

  // Simulacro completo tipo ICFES: 50 preguntas, modo examen y reloj de 50 minutos
  const iniciarCompleto = () => iniciarSimulacro(CONFIG_COMPLETO)

  // Practicar solo una habilidad (desde "Habilidades a reforzar" o las estadísticas)
  const practicarHabilidad = (h) => {
    iniciarSimulacro({ ...CONFIG_ESTANDAR, pruebas: [h.prueba], habilidad: h.clave })
  }

  // Repaso inteligente: lo que falló, lo que nunca ha visto y lo que vio hace más tiempo
  const repasoInteligente = (cantidad = 10) => {
    practicarPreguntas(seleccionInteligente(questions, obtenerSeguimiento(), cantidad), { ...CONFIG_ESTANDAR, tipo: 'inteligente' })
  }

  const practicarMarcadas = () => {
    const ids = new Set(obtenerMarcadas())
    practicarPreguntas(questions.filter(q => ids.has(q.id)).slice(0, 30), { ...CONFIG_ESTANDAR, tipo: 'guardadas' })
  }

  const continuarSimulacro = () => {
    const guardado = obtenerEnCurso()
    if (!guardado) {
      setEnCurso(null)
      return
    }
    setReanudar(guardado)
    abrirQuiz()
  }

  const descartarSimulacro = () => {
    borrarEnCurso()
    setEnCurso(null)
  }

  // Al abrir la app: tamaño de texto elegido y resultados pendientes de enviar (por falta de internet)
  useEffect(() => {
    aplicarPreferencias()
    if (!HAY_SUPABASE) return
    const reintentar = () => { if (obtenerGrupo()) enviarPendientes() }
    reintentar()
    window.addEventListener('online', reintentar) // también al recuperar la conexión
    return () => window.removeEventListener('online', reintentar)
  }, [])

  // Cada cambio de página queda en el historial del navegador
  useEffect(() => {
    // Al abrir la app la dirección no se toca: puede traer los datos de un enlace del correo
    if (paginaEnUrl.current === pagina) return
    paginaEnUrl.current = pagina
    const url = urlDePagina(pagina)
    if (url !== `${window.location.pathname}${window.location.search}`) {
      window.history.pushState({ pagina }, '', url)
    }
  }, [pagina])

  // Tecla ? : ayuda de atajos de teclado (no mientras se escribe)
  useEffect(() => {
    const alTeclear = (e) => {
      if (e.key !== '?' || e.ctrlKey || e.metaKey || e.altKey) return
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName) || e.target.isContentEditable) return
      setAtajos(true)
    }
    window.addEventListener('keydown', alTeclear)
    return () => window.removeEventListener('keydown', alTeclear)
  }, [])

  const finalizarSimulacro = (stats) => {
    if (stats.config?.tipo === 'reto') guardarReto(stats.correctas, stats.total)
    // Cada respuesta (también en los repasos) alimenta el registro por pregunta
    registrarRespuestas(stats.respuestas)
    // Los repasos no cuentan para el historial ni se envían al docente
    if (!stats.esRepaso) guardarIntento(stats)
    if (!stats.esRepaso && HAY_SUPABASE && obtenerGrupo()) {
      setEnvio('enviando')
      enviarResultado(stats).then(setEnvio, () => setEnvio('pendiente'))
    } else {
      setEnvio(null)
    }
    setEstadisticas(stats)
    setReanudar(null)
    setEnCurso(null)
    setPagina('result')
    window.scrollTo(0, 0)
  }

  const volverAInicio = () => {
    setEstadisticas(null)
    setEnvio(null)
    setPreguntasRepaso(null)
    setReanudar(null)
    setEnCurso(obtenerEnCurso()) // si salió a mitad del simulacro, aparece "Continuar"
    setPagina('home')
    window.scrollTo(0, 0)
  }

  // Páginas que se abren desde la barra superior o el pie de página
  const navegar = (destino) => {
    if (destino === 'home') return volverAInicio()
    // Opciones del usuario en la barra superior
    if (destino === 'grupo') {
      volverAInicio()
      setTimeout(() => document.getElementById('grupo')?.scrollIntoView?.({ behavior: 'smooth', block: 'center' }), 50)
      return
    }
    if (destino === 'docente' || destino === 'cuenta') {
      setSeccionDocente(destino === 'cuenta' ? 'cuenta' : 'grupos')
      destino = 'docente'
    }
    setPagina(destino)
    window.scrollTo(0, 0)
  }

  // Botones "atrás" y "adelante" del navegador
  useEffect(() => {
    const alNavegar = () => {
      const destino = paginaDeUrl()
      paginaEnUrl.current = destino // la dirección ya es la de esta página
      if (destino === 'home') {
        // Si estaba en un simulacro, el avance ya quedó guardado y aparece "Continuar"
        setEstadisticas(null)
        setEnvio(null)
        setPreguntasRepaso(null)
        setReanudar(null)
        setEnCurso(obtenerEnCurso())
      }
      setPagina(destino)
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', alNavegar)
    return () => window.removeEventListener('popstate', alNavegar)
  }, [])

  const cargando = <p className="cargando container-simulacro" role="status"><span className="btn-indicador" aria-hidden="true" /> Cargando…</p>

  return (
    <div className="app-wrapper">
      <a className="saltar-contenido" href="#contenido">Saltar al contenido</a>
      <Navbar
        onDocente={HAY_SUPABASE && pagina !== 'docente' && pagina !== 'quiz' ? () => navegar('docente') : null}
        sesion={HAY_SUPABASE ? sesion : null}
        onNavegar={pagina !== 'quiz' ? navegar : null}
        pagina={pagina}
        onAtajos={() => setAtajos(true)}
      />
      <EstadoConexion />
      <AvisoAlmacenamiento />
      <main className="app-main" id="contenido">
        <ErrorBoundary key={pagina} onReiniciar={volverAInicio}>
          <Suspense fallback={cargando}>
            {pagina === 'banco' && (
              <BancoPreguntas
                onVolver={volverAInicio}
                onPracticar={practicarHabilidad}
                onPracticarPreguntas={practicarPreguntas}
              />
            )}
            {pagina === 'acerca' && <AcercaDe onVolver={volverAInicio} />}
            {pagina === 'guia' && <GuiaExamen onVolver={volverAInicio} onIniciarCompleto={iniciarCompleto} />}
            {pagina === 'estadisticas' && (
              <Estadisticas
                onVolver={volverAInicio}
                onIniciar={() => iniciarSimulacro(CONFIG_ESTANDAR)}
                onPracticar={practicarHabilidad}
                onRepasoInteligente={repasoInteligente}
                onPracticarMarcadas={practicarMarcadas}
              />
            )}
            {pagina === 'docente' && (
              <PanelDocente sesion={sesion} seccion={seccionDocente} onSeccion={setSeccionDocente} onVolver={volverAInicio} />
            )}
          </Suspense>
          {pagina === 'home' && (
            <Home
              onIniciar={iniciarSimulacro}
              enCurso={enCurso}
              onContinuar={continuarSimulacro}
              onDescartar={descartarSimulacro}
              onPracticar={practicarHabilidad}
              onRepasoInteligente={repasoInteligente}
              onPracticarMarcadas={practicarMarcadas}
              onEstadisticas={() => navegar('estadisticas')}
              onRetoDiario={empezarReto}
              onCompleto={iniciarCompleto}
              onGuia={() => navegar('guia')}
            />
          )}
          {pagina === 'quiz' && (
            <Quiz
              key={intento}
              config={config}
              preguntasFijas={preguntasRepaso}
              guardado={reanudar}
              onFinalizar={finalizarSimulacro}
              onSalir={volverAInicio}
            />
          )}
          {pagina === 'result' && (
            <Result
              estadisticas={estadisticas}
              envio={envio}
              onReintentar={() => iniciarSimulacro()}
              onRepasar={repasarErrores}
              onPracticar={practicarHabilidad}
              onInicio={volverAInicio}
            />
          )}
        </ErrorBoundary>
      </main>
      {pagina !== 'quiz' && <Footer onNavegar={navegar} />}
      <AvisoActualizacion />
      {bienvenida && pagina === 'home' && <Bienvenida onCerrar={() => setBienvenida(false)} />}
      {atajos && <AyudaAtajos onCerrar={() => setAtajos(false)} />}
    </div>
  )
}
