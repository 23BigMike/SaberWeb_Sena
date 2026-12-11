import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import Quiz from './components/Quiz.jsx'
import Result from './components/Result.jsx'
import { guardarIntento } from './utils/historial.js'
import { obtenerEnCurso, borrarEnCurso } from './utils/enCurso.js'
import { CONFIG_ESTANDAR } from './data/pruebas.js'
import './App.css'

export default function App() {
  const [pagina, setPagina] = useState('home') // 'home' | 'quiz' | 'result'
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

  const finalizarSimulacro = (stats) => {
    // Los repasos no cuentan para el historial
    if (!stats.esRepaso) guardarIntento(stats)
    setEstadisticas(stats)
    setReanudar(null)
    setEnCurso(null)
    setPagina('result')
    window.scrollTo(0, 0)
  }

  const volverAInicio = () => {
    setEstadisticas(null)
    setPreguntasRepaso(null)
    setReanudar(null)
    setEnCurso(obtenerEnCurso()) // si salió a mitad del simulacro, aparece "Continuar"
    setPagina('home')
    window.scrollTo(0, 0)
  }

  return (
    <div className="app-wrapper">
      <a className="saltar-contenido" href="#contenido">Saltar al contenido</a>
      <Navbar />
      <main className="app-main" id="contenido">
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
