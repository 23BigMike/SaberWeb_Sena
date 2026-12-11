import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import Quiz from './components/Quiz.jsx'
import Result from './components/Result.jsx'
import { guardarIntento } from './utils/historial.js'
import { CONFIG_ESTANDAR } from './data/pruebas.js'
import './App.css'

export default function App() {
  const [pagina, setPagina] = useState('home') // 'home' | 'quiz' | 'result'
  const [estadisticas, setEstadisticas] = useState(null)
  const [config, setConfig] = useState(CONFIG_ESTANDAR)
  // null = simulacro normal; un arreglo = repaso de esas preguntas
  const [preguntasRepaso, setPreguntasRepaso] = useState(null)
  // Cambia en cada intento para que el simulacro empiece de cero
  const [intento, setIntento] = useState(0)

  const iniciarSimulacro = (nuevaConfig = config) => {
    setConfig(nuevaConfig)
    setPreguntasRepaso(null)
    setIntento(n => n + 1)
    setPagina('quiz')
  }

  const repasarErrores = (preguntas) => {
    setPreguntasRepaso(preguntas)
    setIntento(n => n + 1)
    setPagina('quiz')
  }

  const finalizarSimulacro = (stats) => {
    const esRepaso = preguntasRepaso !== null
    // Los repasos no cuentan para el historial
    if (!esRepaso) guardarIntento(stats)
    setEstadisticas({ ...stats, esRepaso })
    setPagina('result')
    window.scrollTo(0, 0)
  }

  const volverAInicio = () => {
    setEstadisticas(null)
    setPreguntasRepaso(null)
    setPagina('home')
    window.scrollTo(0, 0)
  }

  return (
    <div className="app-wrapper">
      <a className="saltar-contenido" href="#contenido">Saltar al contenido</a>
      <Navbar />
      <main className="app-main" id="contenido">
        {pagina === 'home' && <Home onIniciar={iniciarSimulacro} />}
        {pagina === 'quiz' && (
          <Quiz
            key={intento}
            config={config}
            preguntasFijas={preguntasRepaso}
            onFinalizar={finalizarSimulacro}
            onSalir={volverAInicio}
          />
        )}
        {pagina === 'result' && (
          <Result
            estadisticas={estadisticas}
            onReintentar={() => iniciarSimulacro()}
            onRepasar={repasarErrores}
            onInicio={volverAInicio}
          />
        )}
      </main>
    </div>
  )
}
