import { PRUEBAS, getPrueba } from '../data/pruebas.js'
import { HABILIDADES } from '../data/habilidades.js'
import { PESOS } from '../utils/puntaje.js'
import { AUTOR } from '../data/autor.js'
import Boton from './Boton.jsx'
import '../styles/Banco.css'
import '../styles/Acerca.css'
import '../styles/Guia.css'

const QUE_EVALUA = {
  'Lectura Crítica': 'Comprender, interpretar y evaluar textos continuos (artículos, ensayos, cuentos) y discontinuos (tablas, infografías, avisos).',
  'Matemáticas': 'Interpretar información, plantear y resolver problemas, y argumentar con razonamiento cuantitativo. No hay fórmulas para memorizar: importa saber usarlas.',
  'Sociales y Ciudadanas': 'Conocer la Constitución y el funcionamiento del Estado, analizar distintas perspectivas y pensar de forma sistémica sobre problemas sociales.',
  'Ciencias Naturales': 'Usar conceptos de biología, química y física, explicar fenómenos e indagar: plantear hipótesis, leer experimentos y sacar conclusiones de datos.',
  'Inglés': 'Comprender avisos, vocabulario, conversaciones cortas, gramática en contexto y textos de lectura en inglés.',
}

const CONSEJOS_GENERALES = [
  'Lee primero la pregunta y luego el texto: así sabes qué buscar.',
  'Descarta las opciones claramente incorrectas antes de elegir.',
  'No dejes preguntas sin responder: una respuesta en blanco nunca suma.',
  'Si una pregunta te toma demasiado tiempo, márcala, sigue y vuelve al final.',
  'Las opciones con palabras absolutas ("siempre", "nunca", "todos") suelen ser incorrectas.',
  'En matemáticas, verifica tu respuesta reemplazándola en el problema cuando puedas.',
]

const DIA_DEL_EXAMEN = [
  'Documento de identidad original y citación impresa o en el celular.',
  'Lápiz de mina negra número 2, borrador y tajalápiz.',
  'Llegar con tiempo al sitio de examen (revisa la dirección el día anterior).',
  'Dormir bien la noche anterior y desayunar antes de salir.',
  'Agua y un refrigerio para el descanso entre sesiones.',
  'No llevar calculadora, celular encendido ni apuntes al salón.',
]

export default function GuiaExamen({ onVolver, onIniciarCompleto }) {
  const sumaPesos = Object.values(PESOS).reduce((a, b) => a + b, 0)
  return (
    <div className="banco-page guia-page">
      <div className="container-simulacro">
        <Boton variante="texto" className="btn-volver" onClick={onVolver}>← Volver al inicio</Boton>
        <h1 className="section-title banco-titulo">🧭 Guía del examen Saber 11°</h1>
        <p className="section-subtitle">Lo que necesitas saber para presentar el examen con confianza.</p>

        <section className="acerca-seccion" aria-labelledby="g-como">
          <h2 id="g-como" className="acerca-subtitulo">¿Cómo es el examen?</h2>
          <p className="acerca-texto">
            El examen Saber 11° del ICFES evalúa cinco pruebas con preguntas de selección múltiple con única respuesta.
            Se presenta en dos sesiones el mismo día, con un descanso entre ellas. Cada prueba se califica de 0 a 100
            y con ellas se calcula un puntaje global de 0 a 500.
          </p>
          <p className="acerca-texto">
            Consulta siempre las fechas, la citación y las condiciones oficiales en el sitio web del ICFES.
          </p>
        </section>

        <section className="acerca-seccion" aria-labelledby="g-puntaje">
          <h2 id="g-puntaje" className="acerca-subtitulo">¿Cómo se calcula el puntaje global?</h2>
          <p className="acerca-texto">
            Es un promedio ponderado: cada prueba se multiplica por su peso, se suman, se dividen entre {sumaPesos} y el resultado se multiplica por 5.
          </p>
          <table className="tabla">
            <thead><tr><th scope="col">Prueba</th><th scope="col">Peso</th></tr></thead>
            <tbody>
              {Object.entries(PESOS).map(([p, w]) => <tr key={p}><td>{getPrueba(p).icono} {p}</td><td>{w}</td></tr>)}
            </tbody>
          </table>
          <p className="guia-ejemplo">
            Ejemplo: 60, 55, 50, 58 y 70 → (60·3 + 55·3 + 50·3 + 58·3 + 70·1) ÷ {sumaPesos} × 5 = <strong>{Math.round(((60 + 55 + 50 + 58) * 3 + 70) / sumaPesos * 5)}</strong> puntos.
          </p>
        </section>

        <section className="acerca-seccion" aria-labelledby="g-pruebas">
          <h2 id="g-pruebas" className="acerca-subtitulo">Qué evalúa cada prueba y cómo prepararte</h2>
          <div className="guia-pruebas">
            {Object.keys(PRUEBAS).map(nombre => {
              const cfg = getPrueba(nombre)
              const habilidades = Object.values(HABILIDADES).filter(h => h.prueba === nombre)
              return (
                <details key={nombre} className="guia-prueba" style={{ borderLeftColor: cfg.color }}>
                  <summary><span aria-hidden="true">{cfg.icono}</span> {nombre}</summary>
                  <p>{QUE_EVALUA[nombre]}</p>
                  <ul>
                    {habilidades.map(h => (
                      <li key={h.nombre}><strong>{h.nombre}:</strong> {h.consejo}</li>
                    ))}
                  </ul>
                </details>
              )
            })}
          </div>
        </section>

        <section className="acerca-seccion" aria-labelledby="g-consejos">
          <h2 id="g-consejos" className="acerca-subtitulo">Estrategias para responder</h2>
          <ul className="acerca-lista">{CONSEJOS_GENERALES.map(c => <li key={c}>{c}</li>)}</ul>
        </section>

        <section className="acerca-seccion" aria-labelledby="g-dia">
          <h2 id="g-dia" className="acerca-subtitulo">Lista para el día del examen</h2>
          <ul className="guia-lista-chequeo">{DIA_DEL_EXAMEN.map(c => <li key={c}>{c}</li>)}</ul>
        </section>

        <div className="guia-cta">
          <p>¿Listo para medirte? Haz el simulacro completo: 50 preguntas en 50 minutos, como en el examen.</p>
          <Boton variante="acento" tamano="grande" onClick={onIniciarCompleto}>📝 Hacer el simulacro completo</Boton>
        </div>
        <p className="acerca-credito guia-credito">Guía elaborada por {AUTOR.nombre}. No reemplaza la información oficial del ICFES.</p>
      </div>
    </div>
  )
}
