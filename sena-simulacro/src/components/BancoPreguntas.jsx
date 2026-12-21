import { useCallback, useMemo, useState } from 'react'
import questions from '../data/questions.js'
import { PRUEBAS, DIFICULTADES, getPrueba } from '../data/pruebas.js'
import { HABILIDADES, getHabilidad } from '../data/habilidades.js'
import { buscarPreguntas, contarPor, paginar, habilidadDePregunta } from '../utils/busqueda.js'
import RevisionPregunta from './RevisionPregunta.jsx'
import BotonMarcar from './BotonMarcar.jsx'
import { obtenerSeguimiento, estadoPregunta, CLAVE_SEGUIMIENTO } from '../utils/seguimiento.js'
import { obtenerMarcadas, CLAVE_MARCADAS } from '../utils/marcadas.js'
import { obtenerNotas, CLAVE_NOTAS } from '../utils/notas.js'
import { mezclar } from '../utils/seleccion.js'
import { useDatos } from '../utils/useDatos.js'
import '../styles/Banco.css'

const POR_PAGINA = 15
const FILTROS_INICIALES = { texto: '', prueba: 'Todas', dificultad: 'Todas', habilidad: 'Todas', recurso: 'todas', estado: 'todas' }
const MAXIMO_PRACTICA = 30
const CLAVES = [CLAVE_SEGUIMIENTO, CLAVE_MARCADAS, CLAVE_NOTAS]
const ESTADOS = [
  ['todas', 'Todas'], ['guardadas', '⭐ Guardadas'], ['connota', '📝 Con nota'], ['falladas', '❌ Falladas'],
  ['nuevas', '🆕 Nunca vistas'], ['acertadas', '✅ Acertadas'],
]
const ETIQUETA_ESTADO = { nueva: null, acertada: '✅ Acertada', fallada: '❌ Fallada' }

// Explorador del banco: buscar, filtrar y estudiar cualquier pregunta con su explicación
export default function BancoPreguntas({ onPracticar, onPracticarPreguntas, onVolver }) {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)
  const [pagina, setPagina] = useState(1)
  const [abierta, setAbierta] = useState(null)
  const leerDatos = useCallback(() => ({ seguimiento: obtenerSeguimiento(), marcadas: obtenerMarcadas(), notas: obtenerNotas() }), [])
  const datos = useDatos(leerDatos, CLAVES)

  const cambiar = (campo, valor) => {
    setFiltros(f => ({
      ...f,
      [campo]: valor,
      // Al cambiar de prueba, la habilidad elegida puede dejar de aplicar
      ...(campo === 'prueba' ? { habilidad: 'Todas' } : {}),
    }))
    setPagina(1)
    setAbierta(null)
  }

  const resultados = useMemo(() => buscarPreguntas(questions, filtros, datos), [filtros, datos])
  const { items, pagina: actual, totalPaginas } = paginar(resultados, pagina, POR_PAGINA)
  const porDificultad = contarPor(resultados, 'dificultad')
  const conRecursos = resultados.filter(q => q.tabla || q.grafica).length

  const habilidades = Object.entries(HABILIDADES)
    .filter(([, h]) => filtros.prueba === 'Todas' || h.prueba === filtros.prueba)

  const hayFiltros = JSON.stringify(filtros) !== JSON.stringify(FILTROS_INICIALES)

  const irAPagina = (n) => {
    setPagina(n)
    setAbierta(null)
    document.getElementById('banco-resultados')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="banco-page">
      <div className="container-simulacro">
        <button className="banco-volver" onClick={onVolver}>← Volver al inicio</button>
        <h1 className="section-title banco-titulo">📖 Banco de preguntas</h1>
        <p className="section-subtitle">
          Explora las {questions.length} preguntas, filtra por prueba, dificultad o habilidad
          y estudia la explicación de cada una.
        </p>

        <div className="banco-filtros" role="search">
          <label className="banco-campo banco-busqueda">
            <span>Buscar</span>
            <input
              type="search"
              value={filtros.texto}
              placeholder="Palabra clave, tema o número de pregunta…"
              onChange={e => cambiar('texto', e.target.value)}
            />
          </label>
          <label className="banco-campo">
            <span>Prueba</span>
            <select value={filtros.prueba} onChange={e => cambiar('prueba', e.target.value)}>
              <option value="Todas">Todas</option>
              {Object.keys(PRUEBAS).map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </label>
          <label className="banco-campo">
            <span>Dificultad</span>
            <select value={filtros.dificultad} onChange={e => cambiar('dificultad', e.target.value)}>
              {DIFICULTADES.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </label>
          <label className="banco-campo">
            <span>Habilidad</span>
            <select value={filtros.habilidad} onChange={e => cambiar('habilidad', e.target.value)}>
              <option value="Todas">Todas</option>
              {habilidades.map(([clave, h]) => <option key={clave} value={clave}>{h.nombre}</option>)}
            </select>
          </label>
          <label className="banco-campo">
            <span>Estado</span>
            <select value={filtros.estado} onChange={e => cambiar('estado', e.target.value)}>
              {ESTADOS.map(([valor, texto]) => <option key={valor} value={valor}>{texto}</option>)}
            </select>
          </label>
          <label className="banco-campo">
            <span>Recursos</span>
            <select value={filtros.recurso} onChange={e => cambiar('recurso', e.target.value)}>
              <option value="todas">Todas</option>
              <option value="tabla">Con tabla</option>
              <option value="grafica">Con gráfica</option>
            </select>
          </label>
        </div>

        <div className="banco-resumen" id="banco-resultados" aria-live="polite">
          <span><strong>{resultados.length}</strong> {resultados.length === 1 ? 'pregunta' : 'preguntas'}</span>
          {DIFICULTADES.slice(1).map(d => (
            <span key={d} className={`banco-dif dif-${d.toLowerCase()}`}>{d}: {porDificultad[d] ?? 0}</span>
          ))}
          <span>📊 Con tabla o gráfica: {conRecursos}</span>
          {hayFiltros && (
            <button className="banco-limpiar" onClick={() => { setFiltros(FILTROS_INICIALES); setPagina(1) }}>
              Limpiar filtros
            </button>
          )}
          {hayFiltros && resultados.length > 0 && onPracticarPreguntas && (
            <button
              className="banco-practicar"
              onClick={() => onPracticarPreguntas(mezclar(resultados).slice(0, MAXIMO_PRACTICA))}
            >
              ▶ Practicar estas ({Math.min(resultados.length, MAXIMO_PRACTICA)})
            </button>
          )}
          {filtros.habilidad !== 'Todas' && onPracticar && (
            <button
              className="banco-practicar"
              onClick={() => onPracticar({ clave: filtros.habilidad, ...getHabilidad(filtros.habilidad) })}
            >
              🎯 Practicar esta habilidad
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <p className="banco-vacio">No hay preguntas con esos filtros. Prueba con otra palabra o quita algún filtro.</p>
        ) : (
          <ol className="banco-lista">
            {items.map(q => {
              const cfg = getPrueba(q.prueba)
              const hab = getHabilidad(habilidadDePregunta(q))
              const estaAbierta = abierta === q.id
              const estado = ETIQUETA_ESTADO[estadoPregunta(datos.seguimiento, q.id)]
              const guardada = datos.marcadas.includes(q.id)
              return (
                <li key={q.id} className={`banco-item ${estaAbierta ? 'abierta' : ''}`} style={{ borderLeftColor: cfg.color }}>
                  <button
                    className="banco-toggle"
                    aria-expanded={estaAbierta}
                    onClick={() => setAbierta(estaAbierta ? null : q.id)}
                  >
                    <span className="banco-id" style={{ background: cfg.bg, color: cfg.color }}>#{q.id}</span>
                    <span className="banco-info">
                      <span className="banco-enunciado">{q.enunciado}</span>
                      <span className="banco-meta">
                        {cfg.icono} {q.prueba} · {q.dificultad}
                        {hab && <> · {hab.nombre}</>}
                        {q.tabla && ' · 📋 Tabla'}
                        {q.grafica && ' · 📈 Gráfica'}
                        {estado && <> · <strong>{estado}</strong></>}
                        {guardada && ' · ⭐'}
                        {datos.notas[q.id] && ' · 📝'}
                      </span>
                    </span>
                    <span className="banco-flecha" aria-hidden="true">{estaAbierta ? '▲' : '▼'}</span>
                  </button>
                  {!estaAbierta && <span className="banco-marcar"><BotonMarcar preguntaId={q.id} compacto /></span>}
                  {estaAbierta && <RevisionPregunta pregunta={q} />}
                </li>
              )
            })}
          </ol>
        )}

        {totalPaginas > 1 && (
          <nav className="banco-paginas" aria-label="Páginas de resultados">
            <button disabled={actual === 1} onClick={() => irAPagina(actual - 1)}>← Anterior</button>
            <span>Página {actual} de {totalPaginas}</span>
            <button disabled={actual === totalPaginas} onClick={() => irAPagina(actual + 1)}>Siguiente →</button>
          </nav>
        )}
      </div>
    </div>
  )
}
