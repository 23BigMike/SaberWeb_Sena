# 3. Arquitectura del sistema

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · **Versión:** 6.0.0

## 3.1 Vista general

SaberWeb SENA es una **aplicación de una sola página (SPA)** hecha con React. Casi todo se ejecuta en el navegador del estudiante: el banco de preguntas viene dentro de la aplicación, y el historial se guarda en `localStorage`. Solo el panel docente usa un servidor externo (Supabase).

```mermaid
flowchart TB
  subgraph Navegador
    UI[Componentes React<br/>Presentación]
    LOG[utils/<br/>Lógica de negocio]
    DAT[data/<br/>Banco de 600 preguntas<br/>habilidades, pruebas, autor]
    ALM[almacenamiento.js<br/>lectura validada + avisos]
    LS[(localStorage<br/>historial, seguimiento, guardadas,<br/>preferencias, simulacro en curso,<br/>grupo, pendientes, tema)]
    SW[Service Worker<br/>caché sin internet]
  end
  subgraph Nube
    V[Vercel<br/>hosting estático]
    SB[(Supabase<br/>PostgreSQL + Auth + RLS)]
    GH[GitHub Actions<br/>integración continua]
  end
  UI --> LOG --> DAT
  LOG --> ALM --> LS
  ALM -. evento saberweb:datos .-> UI
  LOG -- RPC / consultas --> SB
  V -- sirve la app --> Navegador
  SW -. intercepta peticiones .-> V
  GH -. revisa cada cambio .-> V
```

## 3.2 Capas

| Capa | Carpeta | Responsabilidad |
|---|---|---|
| Presentación | `src/components/`, `src/styles/` | Pantallas y controles; no contiene reglas de negocio. |
| Lógica | `src/utils/` | Selección de preguntas, puntaje, historial, logros, respaldo, búsqueda, grupos. Funciones puras y probadas. |
| Datos | `src/data/` | Banco de preguntas, habilidades, configuración de pruebas y datos del autor. |
| Persistencia local | `localStorage` | Historial y estado del estudiante. |
| Servicios externos | `src/utils/supabase.js`, `supabase/esquema.sql` | Panel docente. |

## 3.3 Componentes

| Componente | Función |
|---|---|
| `App` | Controla la página actual (`home`, `quiz`, `result`, `docente`, `banco`, `acerca`, `estadisticas`, `guia`), la bienvenida, la ayuda de atajos (tecla `?`), el flujo entre ellas y el historial del navegador (botón atrás). |
| `Estadisticas` + `GraficaEvolucion` | Indicadores, gráfica SVG de evolución con meta, barras por prueba, dificultad, cobertura y habilidades. |
| `BotonMarcar` | Botón ⭐ reutilizable para guardar preguntas. |
| `AvisoActualizacion` | Avisa cuando el service worker instaló una versión nueva. |
| `EstadoConexion` | Aviso cuando el equipo se queda sin internet. |
| `Ajustes` | Panel ⚙️: tamaño de texto, alto contraste, lectura en voz alta y atajos. |
| `Dialogo` + `Bienvenida` + `AyudaAtajos` | Ventanas accesibles (foco atrapado, Escape) para la primera visita y la ayuda de teclado. |
| `RetoDiario` | Tarjeta del reto del día en la portada. |
| `GuiaExamen` | Página de la guía del examen Saber 11°. |
| `LeerEnVozAlta` | Botón 🔊 que lee la pregunta con la síntesis de voz del navegador. |
| `NotaPregunta` | Notas personales en cada pregunta. |
| `ErrorBoundary` | Captura errores de cualquier página y muestra una pantalla de recuperación. |
| `Navbar` / `Footer` | Navegación, modo oscuro y créditos del autor. |
| `Home` | Portada: inicio rápido, continuar simulacro, unirse a grupo, progreso, configurador. |
| `Configurador` | "Practica a tu manera". |
| `Quiz` + `QuestionCard` + `Recursos` | Simulacro: temporizador, opciones, atajos de teclado, tablas y gráficas SVG. |
| `Result` + `RevisionPregunta` | Resultados, puntaje estimado, revisión, impresión. |
| `Progreso` + `Logros` + `RespaldoProgreso` + `HabilidadesReforzar` | Seguimiento del estudiante. |
| `BancoPreguntas` | Explorador del banco. |
| `AcercaDe` | Información del proyecto y del autor. |
| `PanelDocente` + `AccesoDocente` + `MiCuenta` + `UnirseGrupo` | Funciones con Supabase. |
| `IdentidadUsuario` | Nombre y rol del usuario en la barra, con las opciones de su cuenta. |
| `Boton`, `Campo`, `Aviso` | Sistema de diseño: los usan todas las pantallas. |
| `AvisoAlmacenamiento` | Avisa si el navegador no permite guardar. |
| `InstalarApp` | Instalación de la PWA. |

## 3.4 Módulos de lógica (`src/utils`)

| Módulo | Qué hace |
|---|---|
| `almacenamiento.js` | Lee y escribe en `localStorage` con validación, sin lanzar errores, y emite el evento `saberweb:datos`. |
| `useDatos.js` | Hook que vuelve a leer un dato cuando cambia (en esta pestaña o en otra). |
| `seguimiento.js` | Registro por pregunta, cobertura del banco, aciertos por dificultad y selección del repaso inteligente. |
| `marcadas.js` | Preguntas guardadas. |
| `preferencias.js` | Meta de puntaje, tamaño de texto, alto contraste y lectura en voz alta. |
| `retoDiario.js` | Elige las 5 preguntas del día con una semilla basada en la fecha y guarda los retos. |
| `notas.js` | Notas personales por pregunta (máx. 500 caracteres). |
| `compartir.js` | Texto del resultado y compartir o copiar al portapapeles. |
| `voz.js` | Texto e idioma para la lectura en voz alta. |
| `primeraVisita.js` | Recuerda si ya se mostró la bienvenida. |
| `seleccion.js` | Filtra el banco, elige preguntas equilibradas por prueba (algoritmo Fisher–Yates) y mezcla las opciones reasignando letras y explicaciones. |
| `puntaje.js` | Aciertos por prueba, puntaje 0–100 y global 0–500 con pesos 3-3-3-3-1. |
| `historial.js` | Lee, guarda (máx. 50), resume y borra el historial. |
| `enCurso.js` | Guarda el simulacro sin terminar para continuarlo. |
| `logros.js` | Racha de días y 12 logros calculados del historial. |
| `respaldo.js` | Crea, valida, combina e importa respaldos `.json`. |
| `busqueda.js` | Búsqueda sin tildes, filtros, conteos y paginación del banco. |
| `grupo.js` | Unirse a un grupo, enviar resultados y reintentar los pendientes. |
| `docente.js` | Consultas del panel docente: perfil, grupos y resultados por páginas. |
| `useSesion.js` | Usuario, perfil y cierre de sesión por inactividad. |
| `permisos.js` | Qué puede hacer cada rol en la interfaz. |
| `validaciones.js` + `useFormulario.js` | Reglas, mensajes y comportamiento de los formularios. |
| `resumenGrupo.js` | Estadísticas del grupo y exportación CSV. |
| `instalacion.js` | Detecta si la app se puede instalar. |

## 3.5 Flujo de un simulacro

```mermaid
sequenceDiagram
  actor E as Estudiante
  participant H as Home
  participant A as App
  participant Q as Quiz
  participant U as utils
  participant L as localStorage
  participant S as Supabase
  E->>H: Comenzar simulacro
  H->>A: iniciarSimulacro(config)
  A->>Q: render(config)
  Q->>U: seleccionarPreguntas + mezclarOpciones
  loop cada pregunta
    E->>Q: elige opción
    Q->>L: guardar simulacro en curso
  end
  Q->>A: onFinalizar(estadísticas)
  A->>U: guardarIntento
  U->>L: historial
  opt si pertenece a un grupo
    A->>S: enviar_resultado (o queda pendiente)
  end
  A->>E: Resultados
```

## 3.6 Decisiones de diseño

| Decisión | Motivo |
|---|---|
| Banco de preguntas dentro de la app | Funciona sin internet y sin servidor; las preguntas se validan en cada cambio. |
| Historial en `localStorage` | El estudiante no necesita cuenta y sus datos no salen del equipo. El respaldo `.json` cubre el cambio de equipo. |
| Supabase con funciones `security definer` | El estudiante (anónimo) solo puede verificar un código y enviar un resultado; no puede leer datos de nadie. |
| Row Level Security | Cada docente solo ve sus grupos, aunque use la misma base de datos. |
| Carga diferida (`lazy`) | El panel docente, el banco y "Acerca" no pesan en la carga inicial. |
| Gráficas en SVG propio | Sin librerías externas, accesibles y livianas. |
| Datos del autor en `data/autor.js` | Un único lugar para los créditos que aparecen en toda la app. |
| Almacenamiento con eventos | Cuando un dato cambia (por ejemplo, una ⭐), todas las pantallas que lo muestran se actualizan sin recargar. |
| Historial del navegador | Cada página tiene su dirección; el simulacro y los resultados vuelven a la portada con "atrás" para no perder el avance. |
| División de la compilación | El banco (datos) y React van en archivos aparte: cambian poco y el navegador los reutiliza entre versiones. |
| Service Worker propio | Control total de la caché: red primero para páginas, caché para archivos. |
