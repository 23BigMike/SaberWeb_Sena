import { RESUMEN_PRUEBAS as pruebas, TOTAL_PREGUNTAS, TOTAL_PRUEBAS, PREGUNTAS_EN_SIMULACRO } from '../data/resumen.js'
import { TIEMPO_POR_PREGUNTA, MODOS, CONFIG_ESTANDAR } from '../data/pruebas.js'
import Progreso from './Progreso.jsx'
import Configurador from './Configurador.jsx'
import UnirseGrupo from './UnirseGrupo.jsx'
import InstalarApp from './InstalarApp.jsx'
import RetoDiario from './RetoDiario.jsx'
import { HAY_SUPABASE } from '../utils/conexion.js'
import '../styles/Home.css'

const features = [
  { icono: '🎲', bg: 'rgba(245,166,35,.12)', color: '#d4891a',   titulo: 'Preguntas Aleatorias',   desc: `Cada simulacro selecciona ${PREGUNTAS_EN_SIMULACRO} preguntas al azar de un banco de ${TOTAL_PREGUNTAS}, con el mismo número de cada prueba.` },
  { icono: '⏱️', bg: 'rgba(239,68,68,.1)',  color: '#dc2626',   titulo: 'Temporizador',            desc: `${TIEMPO_POR_PREGUNTA} segundos por pregunta para simular las condiciones reales del ICFES.` },
  { icono: '📊', bg: 'rgba(59,130,246,.1)', color: '#2563eb',   titulo: 'Puntaje estimado',       desc: 'Puntaje de 0 a 500 al estilo del ICFES y estadísticas por prueba al finalizar.' },
  { icono: '💡', bg: 'rgba(34,197,94,.1)',  color: '#16a34a',   titulo: 'Retroalimentación',      desc: 'Explicación de cada respuesta, revisión al final y repaso de las preguntas que fallaste.' },
  { icono: '📝', bg: 'rgba(37,99,235,.1)',  color: '#1d4ed8',   titulo: 'Modo examen',            desc: 'Responde como en el ICFES, sin ver si acertaste, y revisa todo al final.' },
  { icono: '🧭', bg: 'rgba(142,68,173,.1)', color: '#8e44ad',   titulo: 'Habilidades a reforzar', desc: 'Descubre en qué habilidades fallas más y practícalas con un clic.' },
  { icono: '🧠', bg: 'rgba(245,166,35,.12)', color: '#d4891a',  titulo: 'Repaso inteligente',     desc: 'Practica primero lo que fallaste y lo que nunca has visto. Cada repaso ataca lo que más necesitas.' },
  { icono: '📊', bg: 'rgba(59,130,246,.1)', color: '#2563eb',   titulo: 'Estadísticas completas', desc: 'Evolución de tus resultados, meta de puntaje, tiempo por pregunta y avance en el banco.' },
  { icono: '📖', bg: 'rgba(34,197,94,.1)',  color: '#16a34a',   titulo: 'Banco de preguntas',     desc: 'Busca y estudia cualquiera de las preguntas, guarda las difíciles con ⭐ y practícalas.' },
]

const formatoFecha = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

export default function Home({ onIniciar, enCurso, onContinuar, onDescartar, onPracticar, onRepasoInteligente, onPracticarMarcadas, onEstadisticas, onRetoDiario, onCompleto, onGuia }) {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="home-hero">
        <div className="hero-pattern" />
        <div className="hero-content">
          <div className="hero-badge">
            <span aria-hidden="true">🏆</span>
            Preparación Pruebas Saber 11°
          </div>
          <h1 className="hero-title">
            Domina tu <span>Saber 11°</span><br />con práctica real
          </h1>
          <p className="hero-desc">
            Simulacros interactivos con preguntas explicadas al estilo del ICFES.
            Practica las 5 pruebas, analiza tus resultados y mejora tu puntaje.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">{TOTAL_PREGUNTAS}</div>
              <div className="hero-stat-label">Preguntas en el banco</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">{TOTAL_PRUEBAS}</div>
              <div className="hero-stat-label">Pruebas</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">{PREGUNTAS_EN_SIMULACRO}</div>
              <div className="hero-stat-label">Por simulacro</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">{TIEMPO_POR_PREGUNTA}s</div>
              <div className="hero-stat-label">Por pregunta</div>
            </div>
          </div>

          <button className="btn-start-main" onClick={() => onIniciar(CONFIG_ESTANDAR)}>
            <span aria-hidden="true">🚀</span>
            Comenzar Simulacro
          </button>

          {(onCompleto || onGuia) && (
            <div className="hero-secundarios">
              {onCompleto && (
                <button className="btn-hero-secundario" onClick={onCompleto}>
                  <span aria-hidden="true">📝</span> Simulacro completo tipo ICFES <small>50 preguntas · 50 min</small>
                </button>
              )}
              {onGuia && (
                <button className="btn-hero-secundario" onClick={onGuia}>
                  <span aria-hidden="true">🧭</span> Guía del examen
                </button>
              )}
            </div>
          )}

          <InstalarApp />
        </div>
      </section>

      {/* Unirse al grupo del docente (solo si la app tiene conexión configurada) */}
      {HAY_SUPABASE && <UnirseGrupo />}

      {/* Reto del día */}
      {onRetoDiario && <RetoDiario onEmpezar={onRetoDiario} />}

      {/* Simulacro sin terminar */}
      {enCurso && (
        <section className="home-continuar" aria-labelledby="titulo-continuar">
          <div className="container-simulacro">
            <div className="continuar-card animate-fade">
              <div className="continuar-icono" aria-hidden="true">⏸️</div>
              <div className="continuar-info">
                <h2 id="titulo-continuar">Tienes un simulacro sin terminar</h2>
                <p>
                  Vas en la pregunta {enCurso.indice + 1} de {enCurso.preguntas.length}
                  {enCurso.esRepaso && ' · Repaso de errores'}
                  {' · '}Modo {MODOS[enCurso.config?.modo ?? 'estudio']?.nombre.toLowerCase()}
                  {' · '}{formatoFecha.format(new Date(enCurso.fecha))}
                </p>
              </div>
              <div className="continuar-acciones">
                <button className="btn-continuar" onClick={onContinuar}>
                  <span aria-hidden="true">▶</span> Continuar
                </button>
                <button className="btn-descartar" onClick={onDescartar}>Descartar</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Progreso (solo si hay intentos guardados) */}
      <Progreso
        onPracticar={onPracticar}
        onRepasoInteligente={onRepasoInteligente}
        onPracticarMarcadas={onPracticarMarcadas}
        onEstadisticas={onEstadisticas}
      />

      {/* Elegir cómo practicar */}
      <Configurador onIniciar={onIniciar} />

      {/* Features */}
      <section className="home-features">
        <div className="container-simulacro">
          <h2 className="section-title">¿Qué encontrarás?</h2>
          <p className="section-subtitle">Todo lo que necesitas para prepararte para el ICFES</p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card animate-fade" key={i} style={{ animationDelay: `${i * .08}s` }}>
                <div className="feature-icon" style={{ background: f.bg }}>
                  {f.icono}
                </div>
                <div className="feature-title">{f.titulo}</div>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pruebas */}
      <section className="home-pruebas">
        <div className="container-simulacro">
          <h2 className="section-title">Pruebas incluidas</h2>
          <p className="section-subtitle">Preguntas de dificultad baja, media y alta</p>
          <div className="pruebas-grid">
            {pruebas.map((p, i) => (
              <div
                className="prueba-chip animate-fade"
                key={p.nombre}
                style={{ borderLeftColor: p.color, animationDelay: `${i * .07}s` }}
              >
                <span>{p.icono}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '.85rem' }}>{p.nombre}</div>
                  <div style={{ fontSize: '.72rem', color: 'var(--text-muted)', fontWeight: 400 }}>
                    {p.preguntas} preguntas
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
