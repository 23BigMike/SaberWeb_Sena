import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import Quiz from './components/Quiz.jsx'
import Result from './components/Result.jsx'
import { guardarIntento } from './utils/historial.js'
import './App.css'

export default function App() {
  const [pagina, setPagina] = useState('home') // 'home' | 'quiz' | 'result'
  const [estadisticas, setEstadisticas] = useState(null)
  // null = simulacro normal; un arreglo = repaso de esas preguntas
  const [preguntasRepaso, setPreguntasRepaso] = useState(null)

  const iniciarSimulacro = () => {
    setPreguntasRepaso(null)
    setPagina('quiz')
  }

  const repasarErrores = (preguntas) => {
    setPreguntasRepaso(preguntas)
    setPagina('quiz')
  }

  const finalizarSimulacro = (stats) => {
    const esRepaso = preguntasRepaso !== null
    // Solo los simulacros completos cuentan para el historial
    if (!esRepaso) guardarIntento(stats)
    setEstadisticas({ ...stats, esRepaso })
    setPagina('result')
    window.scrollTo(0, 0)
  }

  const volverAInicio = () => {
    setEstadisticas(null)
    setPreguntasRepaso(null)
    setPagina('home')
  }

  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="app-main">
        {pagina === 'home' && <Home onIniciar={iniciarSimulacro} />}
        {pagina === 'quiz' && (
          <Quiz
            preguntasFijas={preguntasRepaso}
            onFinalizar={finalizarSimulacro}
            onSalir={volverAInicio}
          />
        )}
        {pagina === 'result' && (
          <Result
            estadisticas={estadisticas}
            onReintentar={iniciarSimulacro}
            onRepasar={repasarErrores}
            onInicio={volverAInicio}
          />
        )}
      </main>
    </div>
  )
}
