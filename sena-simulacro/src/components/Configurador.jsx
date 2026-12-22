import { useState } from 'react'
import questions from '../data/questions.js'
import { PRUEBAS, CANTIDADES, DIFICULTADES, MODOS, CONFIG_ESTANDAR } from '../data/pruebas.js'
import { filtrarBanco } from '../utils/seleccion.js'
import Boton from './Boton.jsx'
import '../styles/Configurador.css'

// Panel para elegir cómo practicar: pruebas, dificultad, cantidad y tiempo
export default function Configurador({ onIniciar }) {
  const [config, setConfig] = useState(CONFIG_ESTANDAR)
  const disponibles = filtrarBanco(questions, config).length
  const cantidadReal = Math.min(config.cantidad, disponibles)

  const cambiar = (campo, valor) => setConfig(c => ({ ...c, [campo]: valor }))

  const alternarPrueba = (nombre) => setConfig(c => {
    const tiene = c.pruebas.includes(nombre)
    if (tiene && c.pruebas.length === 1) return c // al menos una prueba
    return { ...c, pruebas: tiene ? c.pruebas.filter(p => p !== nombre) : [...c.pruebas, nombre] }
  })

  const todas = config.pruebas.length === Object.keys(PRUEBAS).length

  return (
    <section className="configurador" aria-labelledby="titulo-configurador">
      <div className="container-simulacro">
        <h2 className="section-title" id="titulo-configurador">Practica a tu manera</h2>
        <p className="section-subtitle">Elige las pruebas, la dificultad y cuántas preguntas quieres</p>

        <div className="config-card animate-fade">
          <fieldset className="config-grupo">
            <legend>Pruebas</legend>
            <div className="config-chips">
              <button
                type="button"
                className={`config-chip ${todas ? 'activo' : ''}`}
                aria-pressed={todas}
                onClick={() => cambiar('pruebas', Object.keys(PRUEBAS))}
              >
                Todas
              </button>
              {Object.entries(PRUEBAS).map(([nombre, cfg]) => {
                const activo = config.pruebas.includes(nombre)
                return (
                  <button
                    type="button"
                    key={nombre}
                    className={`config-chip ${activo ? 'activo' : ''}`}
                    style={activo ? { background: cfg.color, borderColor: cfg.color } : undefined}
                    aria-pressed={activo}
                    onClick={() => alternarPrueba(nombre)}
                  >
                    <span aria-hidden="true">{cfg.icono}</span> {nombre}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="config-fila">
            <fieldset className="config-grupo">
              <legend>Dificultad</legend>
              <div className="config-segmentos">
                {DIFICULTADES.map(d => (
                  <button
                    type="button"
                    key={d}
                    className={`config-segmento ${config.dificultad === d ? 'activo' : ''}`}
                    aria-pressed={config.dificultad === d}
                    onClick={() => cambiar('dificultad', d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="config-grupo">
              <legend>Preguntas</legend>
              <div className="config-segmentos">
                {CANTIDADES.map(n => (
                  <button
                    type="button"
                    key={n}
                    className={`config-segmento ${config.cantidad === n ? 'activo' : ''}`}
                    aria-pressed={config.cantidad === n}
                    onClick={() => cambiar('cantidad', n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="config-grupo">
              <legend>Tiempo</legend>
              <div className="config-segmentos">
                <button
                  type="button"
                  className={`config-segmento ${config.conTiempo ? 'activo' : ''}`}
                  aria-pressed={config.conTiempo}
                  onClick={() => cambiar('conTiempo', true)}
                >
                  ⏱ 60 s
                </button>
                <button
                  type="button"
                  className={`config-segmento ${!config.conTiempo ? 'activo' : ''}`}
                  aria-pressed={!config.conTiempo}
                  onClick={() => cambiar('conTiempo', false)}
                >
                  ∞ Sin tiempo
                </button>
              </div>
            </fieldset>

            <fieldset className="config-grupo">
              <legend>Modo</legend>
              <div className="config-segmentos">
                {Object.entries(MODOS).map(([clave, m]) => (
                  <button
                    type="button"
                    key={clave}
                    className={`config-segmento ${config.modo === clave ? 'activo' : ''}`}
                    aria-pressed={config.modo === clave}
                    aria-describedby="ayuda-modo"
                    onClick={() => cambiar('modo', clave)}
                  >
                    <span aria-hidden="true">{m.icono}</span> {m.nombre}
                  </button>
                ))}
              </div>
              <p className="config-ayuda" id="ayuda-modo">{MODOS[config.modo]?.descripcion}</p>
            </fieldset>
          </div>

          <div className="config-pie">
            <p className="config-resumen" aria-live="polite">
              {disponibles === 0
                ? 'No hay preguntas con esa combinación. Prueba con otra dificultad.'
                : cantidadReal < config.cantidad
                  ? `Solo hay ${disponibles} preguntas con esa combinación; el simulacro tendrá ${cantidadReal}.`
                  : `${cantidadReal} preguntas de ${disponibles} disponibles${todas ? ', con el mismo número de cada prueba' : ''}.`}
            </p>
            <Boton variante="primario" onClick={() => onIniciar(config)} disabled={disponibles === 0}>
              <span aria-hidden="true">▶</span> Empezar práctica
            </Boton>
          </div>
        </div>
      </div>
    </section>
  )
}
