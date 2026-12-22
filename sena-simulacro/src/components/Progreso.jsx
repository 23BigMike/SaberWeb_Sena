import { useState } from 'react'
import { obtenerMarcadas, CLAVE_MARCADAS } from '../utils/marcadas.js'
import { useDatos } from '../utils/useDatos.js'
import { obtenerHistorial, borrarHistorial, resumirHistorial, CLAVE_HISTORIAL } from '../utils/historial.js'
import { PRUEBAS, getPrueba } from '../data/pruebas.js'
import { textoPorcentaje } from '../utils/puntaje.js'
import { habilidadesAReforzar } from '../data/habilidades.js'
import HabilidadesReforzar from './HabilidadesReforzar.jsx'
import Logros from './Logros.jsx'
import RespaldoProgreso from './RespaldoProgreso.jsx'
import Boton from './Boton.jsx'
import '../styles/Progreso.css'

const formatoFecha = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
})

function colorPorcentaje(pct) {
  return pct >= 70 ? '#22c55e' : pct >= 50 ? '#3b82f6' : '#f59e0b'
}

const CLAVES_MARCADAS = [CLAVE_MARCADAS]
const CLAVES_HISTORIAL = [CLAVE_HISTORIAL]

// Sección "Tu progreso" de la portada. Solo aparece si hay intentos guardados.
export default function Progreso({ onPracticar, onRepasoInteligente, onPracticarMarcadas, onEstadisticas }) {
  const historial = useDatos(obtenerHistorial, CLAVES_HISTORIAL)
  const [confirmando, setConfirmando] = useState(false)
  const resumen = resumirHistorial(historial)
  const marcadas = useDatos(obtenerMarcadas, CLAVES_MARCADAS)

  if (!resumen) return null

  // Con al menos 3 preguntas respondidas por habilidad, para que el dato sea útil
  const aReforzar = habilidadesAReforzar(resumen.porHabilidad, { minimo: 3, limite: 3 })

  const borrar = () => {
    borrarHistorial()
    setConfirmando(false)
  }

  // Del más antiguo al más reciente para la mini gráfica
  const recientes = [...resumen.ultimos].reverse()

  return (
    <section className="home-progreso">
      <div className="container-simulacro">
        <h2 className="section-title">Tu progreso</h2>
        <p className="section-subtitle">Se guarda solo en este navegador</p>

        <div className="progreso-card animate-fade">
          {onRepasoInteligente && (
            <div className="progreso-acciones">
              <Boton variante="primario" onClick={() => onRepasoInteligente(10)}>
                🧠 Repaso inteligente
              </Boton>
              <Boton onClick={onPracticarMarcadas} disabled={!marcadas.length}>
                ⭐ Practicar guardadas ({marcadas.length})
              </Boton>
              <Boton onClick={onEstadisticas}>📊 Ver estadísticas completas</Boton>
            </div>
          )}
          <div className="progreso-stats">
            <div className="progreso-stat">
              <div className="progreso-num">{resumen.intentos}</div>
              <div className="progreso-label">Simulacros</div>
            </div>
            <div className="progreso-stat">
              <div className="progreso-num" style={{ color: textoPorcentaje(resumen.mejor) }}>{resumen.mejor}%</div>
              <div className="progreso-label">Mejor puntaje</div>
            </div>
            <div className="progreso-stat">
              <div className="progreso-num" style={{ color: textoPorcentaje(resumen.promedio) }}>{resumen.promedio}%</div>
              <div className="progreso-label">Promedio</div>
            </div>
            {resumen.mejorGlobal !== null && (
              <div className="progreso-stat">
                <div className="progreso-num">{resumen.mejorGlobal}<small>/500</small></div>
                <div className="progreso-label">Mejor puntaje ICFES (estimado)</div>
              </div>
            )}
          </div>

          <div className="progreso-columnas">
            {/* Últimos intentos */}
            <div>
              <div className="progreso-subtitulo">Últimos simulacros</div>
              <div className="progreso-barras" role="list">
                {recientes.map(i => (
                  <div className="progreso-barra" role="listitem" key={i.fecha} title={`${i.porcentaje}% · ${formatoFecha.format(new Date(i.fecha))}`}>
                    <div className="progreso-barra-pct">{i.porcentaje}%</div>
                    <div className="progreso-barra-track">
                      <div
                        className="progreso-barra-fill"
                        style={{ height: `${Math.max(i.porcentaje, 4)}%`, background: colorPorcentaje(i.porcentaje) }}
                      />
                    </div>
                    <div className="progreso-barra-fecha">{formatoFecha.format(new Date(i.fecha))}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Acumulado por prueba */}
            <div>
              <div className="progreso-subtitulo">Aciertos por prueba (acumulado)</div>
              {Object.keys(PRUEBAS).map(nombre => {
                const s = resumen.porPrueba[nombre]
                const cfg = getPrueba(nombre)
                const pct = s?.total ? Math.round((s.correctas / s.total) * 100) : null
                return (
                  <div className="progreso-prueba" key={nombre}>
                    <span className="progreso-prueba-nombre">{cfg.icono} {nombre}</span>
                    <div className="progreso-prueba-track">
                      <div className="progreso-prueba-fill" style={{ width: `${pct ?? 0}%`, background: cfg.color }} />
                    </div>
                    <span className="progreso-prueba-pct">{pct === null ? '—' : `${pct}%`}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <Logros historial={historial} />

          {aReforzar.length > 0 && (
            <div className="progreso-habilidades">
              <HabilidadesReforzar
                items={aReforzar}
                onPracticar={onPracticar}
                descripcion="Según todos tus simulacros, estas son las habilidades en las que más fallas."
              />
            </div>
          )}

          <div className="progreso-borrar">
            <RespaldoProgreso />
            {confirmando ? (
              <>
                <span>¿Borrar todo tu historial? No se puede deshacer.</span>
                <Boton variante="peligro" tamano="pequeno" onClick={borrar}>Sí, borrar</Boton>
                <Boton tamano="pequeno" onClick={() => setConfirmando(false)}>Cancelar</Boton>
              </>
            ) : (
              <Boton variante="peligro-suave" tamano="pequeno" onClick={() => setConfirmando(true)}>🗑 Borrar historial</Boton>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
