import { useState, useEffect, lazy, Suspense } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import Quiz from './components/Quiz.jsx'
import Result from './components/Result.jsx'
import { guardarIntento } from './utils/historial.js'
import { obtenerEnCurso, borrarEnCurso } from './utils/enCurso.js'
import { CONFIG_ESTANDAR } from './data/pruebas.js'
import { HAY_SUPABASE } from './utils/conexion.js'
import { obtenerGrupo, enviarResultado, enviarPendientes } from './utils/grupo.js'
import './App.css'

// El panel docente se descarga solo cuando se abre
const PanelDocente = lazy(() => import('./components/PanelDocente.jsx'))

// Se abre el panel docente al volver del correo de confirmación (?docente)
const paginaInicial = () => (HAY_SUPABASE && /[?&]docente\b/.test(window.location.search) ? 'docente' : 'home')

export default function App() {
  const [pagina, setPagina] = useState(paginaInicial) // 'home' | 'quiz' | 'result' | 'docente'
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

  const repasarErrores = (preguntas) => {
    borrarEnCurso()
    setPreguntasRepaso(preguntas)
    setReanudar(null)
    abrirQuiz()
  }

  // Practicar solo una habilidad (desde "Habilidades a reforzar")
  const practicarHabilidad = (h) => {
    iniciarSimulacro({ ...CONFIG_ESTANDAR, pruebas: [h.prueba], habilidad: h.clave })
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

  // Al abrir la app, enviar los resultados que quedaron pendientes (por falta de internet)
  useEffect(() => {
    if (HAY_SUPABASE && obtenerGrupo()) enviarPendientes()
  }, [])

  const finalizarSimulacro = (stats) => {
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

  const abrirPanelDocente = () => {
    setPagina('docente')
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

  return (
    <div className="app-wrapper">
      <a className="saltar-contenido" href="#contenido">Saltar al contenido</a>
      <Navbar
        onDocente={HAY_SUPABASE && pagina !== 'docente' && pagina !== 'quiz' ? abrirPanelDocente : null}
      />
      <main className="app-main" id="contenido">
        {pagina === 'docente' && (
          <Suspense fallback={<p className="docente-cargando container-simulacro">Cargando panel docente…</p>}>
            <PanelDocente onVolver={volverAInicio} />
          </Suspense>
        )}
        {pagina === 'home' && (
          <Home
            onIniciar={iniciarSimulacro}
            enCurso={enCurso}
            onContinuar={continuarSimulacro}
            onDescartar={descartarSimulacro}
            onPracticar={practicarHabilidad}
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
      </main>
    </div>
  )
}
