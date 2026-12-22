import { AUTOR, PROYECTO, CREDITO } from '../data/autor.js'
import { RESUMEN_PRUEBAS, TOTAL_PREGUNTAS } from '../data/resumen.js'
import { HABILIDADES } from '../data/habilidades.js'
import { obtenerHistorial } from '../utils/historial.js'
import RespaldoProgreso from './RespaldoProgreso.jsx'
import Boton from './Boton.jsx'
import '../styles/Banco.css'
import '../styles/Acerca.css'

const OBJETIVOS = [
  'Ofrecer a los estudiantes una herramienta gratuita para practicar las cinco pruebas del examen Saber 11°.',
  'Explicar cada respuesta para que el estudiante aprenda de sus errores y no solo memorice.',
  'Identificar las habilidades más débiles de cada estudiante y de cada grupo.',
  'Dar a los docentes un panel para seguir el avance de sus grupos.',
  'Personalizar el estudio de cada estudiante con su propio registro de preguntas y metas.',
]

const TECNOLOGIAS = [
  { nombre: 'React 19', uso: 'Interfaz de usuario por componentes' },
  { nombre: 'Vite 8', uso: 'Servidor de desarrollo y compilación' },
  { nombre: 'Supabase', uso: 'Base de datos PostgreSQL, autenticación y RLS para el panel docente' },
  { nombre: 'Vitest + Testing Library', uso: 'Pruebas automáticas unitarias y de integración' },
  { nombre: 'ESLint', uso: 'Revisión estática del código' },
  { nombre: 'GitHub Actions', uso: 'Integración continua en cada cambio' },
  { nombre: 'Vercel', uso: 'Publicación automática de la aplicación' },
  { nombre: 'PWA (Service Worker)', uso: 'Instalación en el celular y uso sin internet' },
  { nombre: 'Web Speech API', uso: 'Lectura de las preguntas en voz alta' },
  { nombre: 'Content Security Policy', uso: 'Cabeceras de seguridad contra inyección de código y clickjacking' },
  { nombre: 'Vitest Coverage (V8)', uso: 'Medición de la cobertura de las pruebas automáticas' },
]

const MODULOS = [
  { icono: '🎲', nombre: 'Motor de simulacros', desc: 'Selección equilibrada de preguntas, opciones en orden aleatorio, temporizador por pregunta o general, modo estudio, modo examen y simulacro completo de 50 preguntas.' },
  { icono: '🎯', nombre: 'Reto del día', desc: '5 preguntas diarias, una por prueba, iguales para todos, con su propia racha.' },
  { icono: '🏅', nombre: 'Calificación', desc: 'Puntaje por prueba (0–100) y global estimado (0–500) con la ponderación del ICFES.' },
  { icono: '🧭', nombre: 'Análisis por habilidades', desc: `${Object.keys(HABILIDADES).length} habilidades evaluadas, con consejos y práctica dirigida.` },
  { icono: '📈', nombre: 'Progreso y logros', desc: 'Historial local, racha de días, logros, respaldo e importación del progreso.' },
  { icono: '📊', nombre: 'Estadísticas', desc: 'Evolución de resultados, meta de puntaje, tiempo por pregunta, aciertos por dificultad y cobertura del banco.' },
  { icono: '🧠', nombre: 'Repaso inteligente', desc: 'Registro de cada pregunta respondida para priorizar las falladas y las nunca vistas.' },
  { icono: '⭐', nombre: 'Preguntas guardadas y notas', desc: 'Marca preguntas difíciles, escribe tus propias notas en cada una y practícalas después.' },
  { icono: '🧭', nombre: 'Guía del examen', desc: 'Cómo es el Saber 11°, cálculo del puntaje, consejos por habilidad y lista para el día del examen.' },
  { icono: '♿', nombre: 'Accesibilidad', desc: 'Tamaño de texto, alto contraste, lectura en voz alta, atajos de teclado y navegación completa con teclado.' },
  { icono: '📖', nombre: 'Banco de preguntas', desc: 'Búsqueda por texto y filtros por prueba, dificultad, habilidad y recursos.' },
  { icono: '👩‍🏫', nombre: 'Panel docente', desc: 'Grupos con código, resultados de los estudiantes, habilidades del grupo y exportación a Excel.' },
]

export default function AcercaDe({ onVolver }) {
  const hayHistorial = obtenerHistorial().length > 0

  return (
    <div className="acerca-page">
      <div className="container-simulacro">
        <Boton variante="texto" className="btn-volver" onClick={onVolver}>← Volver al inicio</Boton>

        <section className="acerca-hero animate-fade">
          <div className="acerca-logo" aria-hidden="true">🎓</div>
          <h1>{PROYECTO.nombre}</h1>
          <p>{PROYECTO.descripcion}</p>
          <span className="acerca-version">Versión {PROYECTO.version}</span>
        </section>

        <section className="acerca-autor animate-fade" aria-labelledby="titulo-autor">
          <h2 id="titulo-autor" className="acerca-subtitulo">Autor del proyecto</h2>
          <div className="autor-card">
            <div className="autor-avatar" aria-hidden="true">MN</div>
            <div className="autor-datos">
              <strong className="autor-nombre">{AUTOR.nombre}</strong>
              <span>{AUTOR.rol}</span>
              <span>{AUTOR.programa}</span>
              <span>{AUTOR.grupo} · Ficha {AUTOR.ficha}</span>
              <span>{AUTOR.institucion}</span>
            </div>
          </div>
        </section>

        <section className="acerca-seccion" aria-labelledby="titulo-objetivos">
          <h2 id="titulo-objetivos" className="acerca-subtitulo">Objetivos</h2>
          <ul className="acerca-lista">
            {OBJETIVOS.map(o => <li key={o}>{o}</li>)}
          </ul>
        </section>

        <section className="acerca-seccion" aria-labelledby="titulo-modulos">
          <h2 id="titulo-modulos" className="acerca-subtitulo">Módulos del sistema</h2>
          <div className="acerca-modulos">
            {MODULOS.map(m => (
              <div className="acerca-modulo" key={m.nombre}>
                <span aria-hidden="true">{m.icono}</span>
                <strong>{m.nombre}</strong>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="acerca-seccion" aria-labelledby="titulo-banco">
          <h2 id="titulo-banco" className="acerca-subtitulo">Contenido: {TOTAL_PREGUNTAS} preguntas</h2>
          <table className="tabla">
            <thead><tr><th scope="col">Prueba</th><th scope="col">Preguntas</th><th scope="col">Habilidades</th></tr></thead>
            <tbody>
              {RESUMEN_PRUEBAS.map(p => (
                <tr key={p.nombre}>
                  <td>{p.icono} {p.nombre}</td>
                  <td>{p.preguntas}</td>
                  <td>{Object.values(HABILIDADES).filter(h => h.prueba === p.nombre).length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="acerca-seccion" aria-labelledby="titulo-tecnologias">
          <h2 id="titulo-tecnologias" className="acerca-subtitulo">Tecnologías</h2>
          <table className="tabla">
            <thead><tr><th scope="col">Tecnología</th><th scope="col">Uso en el proyecto</th></tr></thead>
            <tbody>
              {TECNOLOGIAS.map(t => <tr key={t.nombre}><td><strong>{t.nombre}</strong></td><td>{t.uso}</td></tr>)}
            </tbody>
          </table>
        </section>

        <section className="acerca-seccion" aria-labelledby="titulo-datos">
          <h2 id="titulo-datos" className="acerca-subtitulo">Tus datos</h2>
          <p className="acerca-texto">
            Tu historial se guarda solo en este navegador. Puedes descargarlo en un archivo y
            recuperarlo en otro equipo. Si te unes al grupo de un docente, solo se envían tu
            nombre y tus resultados, con tu autorización (Ley 1581 de 2012).
          </p>
          <RespaldoProgreso hayHistorial={hayHistorial} />
        </section>

        <section className="acerca-seccion" aria-labelledby="titulo-aviso">
          <h2 id="titulo-aviso" className="acerca-subtitulo">Aviso</h2>
          <p className="acerca-texto">
            {PROYECTO.nombre} es un proyecto educativo independiente y no está afiliado al ICFES.
            El puntaje es una estimación de referencia, no una predicción del resultado real.
          </p>
          <p className="acerca-credito">{CREDITO}</p>
        </section>
      </div>
    </div>
  )
}
