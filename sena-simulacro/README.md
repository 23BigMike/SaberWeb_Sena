# 🎓 SaberWeb SENA — Simulacro Saber 11°

Aplicación web interactiva para preparación de las Pruebas Saber 11° (ICFES).

**Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · SENA

### 🌐 Pruébala en línea: **https://saber-web-sena.vercel.app**

## 🚀 Instalación y ejecución

```bash
npm install      # 1. Instalar dependencias
npm run dev      # 2. Iniciar en http://localhost:5173
```

### Comandos disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Inicia la app en modo desarrollo |
| `npm run build` | Genera la versión para publicar (carpeta `dist/`) |
| `npm run preview` | Muestra la versión de `dist/` en el navegador |
| `npm run lint` | Revisa el código con ESLint |
| `npm run validar` | Revisa que todas las preguntas estén bien construidas |
| `npm test` | Ejecuta las pruebas automáticas (Vitest) |
| `npm run respaldo:bd` | Copia de la base de datos |
| `npm run cobertura` | Pruebas con informe de cobertura (`coverage/index.html`) |

## ✨ Características

- 📝 **Banco de 600 preguntas** explicadas (120 por prueba), algunas con **tablas y gráficas**
- 🎲 **Simulacro estándar**: 10 preguntas aleatorias, **2 de cada prueba**
- 📝 **Simulacro completo tipo ICFES**: 50 preguntas en modo examen con reloj general de 50 minutos
- 🎯 **Reto del día**: 5 preguntas diarias (una por prueba), iguales para todos, con racha
- 🧭 **Guía del examen**: estructura, cálculo del puntaje, consejos por prueba y lista para el día del examen
- 📝 **Notas personales** en cada pregunta y filtro "Con nota" en el banco
- 🔊 **Lectura en voz alta** de la pregunta y sus opciones
- ⚙️ **Ajustes de accesibilidad**: tamaño del texto, **alto contraste** y botón de escuchar
- 📤 **Compartir resultado** (menú del celular o copiar)
- 👋 **Bienvenida** en la primera visita y **ayuda de atajos** con la tecla `?`
- 📶 **Aviso sin conexión** y estadísticas **imprimibles**
- 🔒 **Cabeceras de seguridad** (CSP, anti-clickjacking) y **cobertura de pruebas** (`npm run cobertura`)
- 🎛️ **Practica a tu manera**: elige pruebas, dificultad, 10/20/30/50 preguntas y con o sin tiempo
- 📊 **Mis estadísticas**: evolución con meta de puntaje, tiempo por pregunta, aciertos por prueba y dificultad, banco visto y todas las habilidades
- 🧠 **Repaso inteligente**: primero lo que fallaste, luego lo que nunca has visto
- ⭐ **Preguntas guardadas**: márcalas en el simulacro, la revisión o el banco y practícalas juntas
- 📖 **Banco de preguntas**: busca entre las 600 preguntas por texto, prueba, dificultad, habilidad, recurso o estado (guardadas, falladas, nunca vistas, acertadas), y estudia su explicación
- 🔠 **Tamaño de texto** ajustable (3 tamaños) y **botón atrás** del navegador en todas las páginas
- 🏆 **Logros y racha**: 12 logros con avance, racha de días seguidos y días practicados
- 💾 **Respaldo del progreso**: descarga tu historial en un archivo y recupéralo en otro equipo
- 🖨️ **Reporte imprimible**: imprime o guarda como PDF tus resultados con todas las explicaciones
- ℹ️ **Acerca del proyecto**: autor, objetivos, módulos y tecnologías
- 🛡️ **Manejo de errores**: si algo falla, la app se recupera sin perder tu progreso
- 📝 **Modo examen**: como en el ICFES, sin ver si acertaste hasta el final (puedes cambiar tu respuesta antes de continuar)
- 🧭 **Habilidades a reforzar**: muestra en qué competencias fallas más, con un consejo y un botón para practicarlas
- ⏸️ **Pausar y continuar**: si sales o cierras la página, el simulacro se retoma donde ibas
- 👩‍🏫 **Panel docente** (opcional, con Supabase): el docente crea grupos con un código; los estudiantes se unen con el código y su nombre, y el docente ve sus resultados, las habilidades que más le cuestan al grupo y puede descargarlos para Excel
- 🔀 **Opciones en orden aleatorio** en cada intento
- ⏱️ **Temporizador de 60 s** por pregunta (se detiene al responder)
- 🏅 **Puntaje global estimado de 0 a 500** con la ponderación del ICFES
- 💡 **Retroalimentación inmediata** y **revisión al final** de cada pregunta
- 🎯 **Repasar mis errores**: practica solo las preguntas que fallaste
- 📈 **Tu progreso**: historial guardado en el navegador
- ⌨️ **Atajos de teclado**: A–D para responder, Enter para continuar
- 🌙 **Modo oscuro** (recuerda tu preferencia)
- 📲 **Instalable en el celular** y funciona **sin internet** (PWA)
- ♿ **Accesible**: navegación con teclado, lectores de pantalla y buen contraste
- 🔗 **Vista previa al compartir** el enlace (WhatsApp, Facebook, X…)
- 🎨 **React 19 + Vite 8**, CSS propio, pruebas con Vitest

## 📚 Pruebas incluidas

| Prueba | Preguntas | Baja | Media | Alta |
|--------|-----------|------|-------|------|
| Lectura Crítica | 120 | 22 | 61 | 37 |
| Matemáticas | 120 | 23 | 62 | 35 |
| Sociales y Ciudadanas | 120 | 16 | 71 | 33 |
| Ciencias Naturales | 120 | 23 | 68 | 29 |
| Inglés | 120 | 30 | 61 | 29 |
| **Total** | **600** | **114** | **323** | **163** |

Las 16 preguntas iniciales están basadas en los ejemplos explicados del ICFES. Las demás son **originales**, escritas con el formato y las competencias que describe la guía de orientación Saber 11 del ICFES.

### Sobre el puntaje estimado

En el examen real cada prueba se califica de 0 a 100 y el puntaje global (0 a 500) es un promedio ponderado: Lectura Crítica, Matemáticas, Sociales y Ciencias pesan 3, e Inglés pesa 1. La app aplica esa fórmula sobre el porcentaje de aciertos. El ICFES usa un modelo estadístico más complejo, así que el resultado es **una referencia, no una predicción exacta**.

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── Navbar.jsx        ← Barra superior y botón de modo oscuro
│   ├── Home.jsx          ← Portada
│   ├── Configurador.jsx  ← "Practica a tu manera"
│   ├── Progreso.jsx      ← "Tu progreso" (historial)
│   ├── Quiz.jsx          ← Simulacro (temporizador, progreso)
│   ├── QuestionCard.jsx  ← Pregunta, opciones, atajos y explicación
│   ├── Recursos.jsx      ← Tablas y gráficas de las preguntas
│   ├── Result.jsx        ← Resultados, puntaje estimado, revisión e impresión
│   ├── RevisionPregunta.jsx ← Pregunta completa con respuesta y explicación
│   ├── HabilidadesReforzar.jsx ← Habilidades con más errores y consejos
│   ├── BancoPreguntas.jsx ← Explorador del banco (búsqueda y filtros)
│   ├── AcercaDe.jsx      ← Autor, objetivos, módulos y tecnologías
│   ├── Estadisticas.jsx  ← Mis estadísticas (indicadores, gráficas, meta)
│   ├── GraficaEvolucion.jsx ← Gráfica SVG de evolución con meta
│   ├── BotonMarcar.jsx   ← Botón ⭐ para guardar preguntas
│   ├── AvisoActualizacion.jsx ← Aviso de versión nueva
│   ├── Logros.jsx        ← Racha de práctica y logros
│   ├── RespaldoProgreso.jsx ← Descargar / importar el progreso
│   ├── Footer.jsx        ← Pie de página con créditos del autor
│   ├── ErrorBoundary.jsx ← Recuperación ante errores
│   ├── PanelDocente.jsx  ← Panel del docente (Supabase)
│   ├── AccesoDocente.jsx ← Inicio de sesión y registro
│   ├── MiCuenta.jsx      ← Nombre y contraseña del docente
│   ├── IdentidadUsuario.jsx ← Usuario y rol en la barra superior
│   ├── Boton, Campo, Aviso ← Sistema de diseño
│   ├── UnirseGrupo.jsx   ← El estudiante se une a un grupo
│   └── InstalarApp.jsx   ← Botón para instalar la PWA
├── data/
│   ├── questions.js      ← Une todas las preguntas
│   ├── banco/            ← Preguntas por prueba
│   ├── autor.js          ← Datos del autor y del proyecto (créditos)
│   ├── pruebas.js        ← Colores, iconos y opciones de práctica
│   ├── habilidades.js    ← Habilidades de cada prueba y a cuál pertenece cada pregunta
│   └── resumen.js        ← Totales calculados a partir del banco
├── utils/
│   ├── seleccion.js      ← Cómo se eligen y mezclan las preguntas
│   ├── puntaje.js        ← Puntaje estimado al estilo ICFES
│   ├── historial.js      ← Historial en el navegador
│   ├── enCurso.js        ← Simulacro sin terminar (para continuar después)
│   ├── almacenamiento.js ← Acceso seguro y validado a localStorage
│   ├── useDatos.js       ← Hook que actualiza la pantalla cuando cambian los datos
│   ├── seguimiento.js    ← Registro por pregunta y repaso inteligente
│   ├── marcadas.js       ← Preguntas guardadas
│   ├── preferencias.js   ← Meta de puntaje y tamaño de texto
│   ├── logros.js         ← Logros y racha calculados del historial
│   ├── respaldo.js       ← Exportar / importar el historial
│   ├── busqueda.js       ← Búsqueda, filtros y paginación del banco
│   ├── grupo.js          ← Grupo del docente y envío de resultados
│   ├── docente.js        ← Consultas del panel docente
│   ├── useSesion.js      ← Usuario, perfil y cierre por inactividad
│   ├── permisos.js       ← Qué puede hacer cada rol
│   ├── validaciones.js   ← Reglas y mensajes de los formularios
│   └── resumenGrupo.js   ← Estadísticas del grupo para el docente
├── styles/               ← Estilos por componente (Global.css tiene el tema)
├── test/                 ← Configuración de las pruebas
├── App.jsx
└── main.jsx
public/
├── manifest.webmanifest  ← App instalable
├── sw.js                 ← Uso sin internet
├── og-image.png          ← Imagen al compartir el enlace
└── icons/
```

## ➕ Agregar más preguntas

Agrega la pregunta en el archivo de su prueba dentro de `src/data/banco/` (el color y el icono se toman de `src/data/pruebas.js`) y añade su `id` a la habilidad que corresponda en `src/data/habilidades.js`.

Las preguntas del **banco de repaso** (`src/data/banco/repaso.js`, archivos `*3.js` y `*4.js`) no se agregan en `habilidades.js`: cada una trae el campo `habilidad` (por ejemplo `habilidad: 'mat-resolver'`) y se asigna sola. Son originales y siguen los tipos de pregunta más frecuentes en los cuadernillos del ICFES 2021-2026.

Luego verifica que esté bien construida:

```bash
npm run validar
```

```js
{
  id: 538,                          // Único
  prueba: 'Matemáticas',            // Nombre exacto de la prueba
  dificultad: 'Media',              // 'Baja' | 'Media' | 'Alta'
  contexto: 'Texto de contexto...', // Opcional
  fuente: 'Fuente del texto',       // Opcional
  tabla: {                          // Opcional
    titulo: 'Ventas por mes',
    encabezados: ['Mes', 'Ventas'],
    filas: [['Enero', 120], ['Febrero', 150]],
  },
  grafica: {                        // Opcional: 'barras' o 'lineas'
    tipo: 'barras',
    titulo: 'Ventas por mes',
    etiquetas: ['Enero', 'Febrero'],
    series: [{ nombre: 'Ventas', valores: [120, 150] }],
    unidad: '%',                    // Opcional
  },
  enunciado: '¿Pregunta?',
  opciones: [
    { letra: 'A', texto: 'Opción A' },
    { letra: 'B', texto: 'Opción B' },
    { letra: 'C', texto: 'Opción C' },
    { letra: 'D', texto: 'Opción D' },
  ],
  respuestaCorrecta: 'B',
  explicacion: 'Por qué la respuesta es correcta...',
  explicacionOpciones: {            // Por qué cada opción incorrecta no lo es
    A: '...', C: '...', D: '...',
  },
  evalua: '¿Qué habilidad evalúa esta pregunta?',
}
```

> En las explicaciones, evita escribir "la opción B": las opciones se muestran en orden aleatorio. Si una explicación menciona una letra, esa pregunta se muestra sin mezclar.

## 👩‍🏫 Panel docente (Supabase)

El panel es opcional: sin configurarlo, la app funciona igual y guarda todo solo en el navegador.

**Cómo funciona**
- El **docente** crea una cuenta (correo y contraseña), crea un grupo y comparte el código o el enlace (`...vercel.app/?grupo=CODIGO`).
- El **estudiante** se une desde la portada con el código y su nombre, **sin contraseña**, y acepta la autorización de tratamiento de datos (Ley 1581 de 2012).
- Al terminar cada simulacro (no los repasos), el resultado se envía al grupo. Si no hay internet, se envía después.
- Solo se envían el nombre y los resultados. Cada docente solo ve sus grupos (Row Level Security).

**Configuración**
1. En Supabase, abrir **SQL Editor** y ejecutar [`supabase/esquema.sql`](supabase/esquema.sql).
2. En **Authentication → URL Configuration**: Site URL con la dirección publicada y, en Redirect URLs, `https://TU-APP.vercel.app/**` y `http://localhost:5173/**`.
3. Crear `.env.local` (no se sube a GitHub) con la **Publishable key**, nunca la Secret key:
   ```
   VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
4. En Vercel, agregar esas dos mismas variables en **Settings → Environment Variables** y volver a publicar.

---

© 2026 **MIGUEL ANGEL NARVAEZ MONTUFAR**. Todos los derechos reservados. Más documentación en [`../docs`](../docs/).
