# 🎓 Simulacro Saber 11° — SENA

Aplicación web interactiva para preparación de las Pruebas Saber 11° (ICFES).

## 🚀 Instalación y ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar servidor de desarrollo
```bash
npm run dev
```

### 3. Abrir en el navegador
```
http://localhost:5173
```

## 📁 Estructura del proyecto

```
src/
├── components/
│   ├── Navbar.jsx        ← Barra de navegación profesional
│   ├── Home.jsx          ← Página de inicio con hero y features
│   ├── Quiz.jsx          ← Lógica del simulacro (timer, progreso, puntaje)
│   ├── QuestionCard.jsx  ← Tarjeta de pregunta con feedback
│   └── Result.jsx        ← Resultados con dashboard de estadísticas
├── styles/
│   ├── Global.css        ← Variables CSS y estilos base
│   ├── index.css         ← Utilidades globales
│   ├── Navbar.css
│   ├── Home.css
│   ├── Quiz.css
│   ├── questionCard.css
│   └── Result.css
├── data/
│   ├── questions.js      ← Une todas las preguntas (16 iniciales + banco/)
│   ├── banco/            ← Preguntas por prueba (lecturaCritica.js, matematicas.js, ...)
│   ├── pruebas.js        ← Colores, iconos y configuración (tiempo, cantidad)
│   └── resumen.js        ← Totales calculados a partir del banco
├── App.jsx               ← Enrutador principal
└── main.jsx              ← Punto de entrada
```

## ✨ Características

- 📝 **Banco de 105 preguntas** explicadas (21 por prueba)
- 🎲 **10 preguntas aleatorias** por simulacro, **2 de cada prueba**
- ⏱️ **Temporizador de 60s** por pregunta
- 📊 **Dashboard de estadísticas** por prueba al finalizar
- 💡 **Retroalimentación inmediata** con explicación completa
- 📱 **Diseño responsive** para móvil y escritorio
- 🎨 **React 19 + Vite** con CSS propio (sin Bootstrap)

## 📚 Pruebas incluidas

| Prueba | Preguntas | Baja | Media | Alta |
|--------|-----------|------|-------|------|
| Lectura Crítica | 21 | 4 | 10 | 7 |
| Matemáticas | 21 | 4 | 10 | 7 |
| Sociales y Ciudadanas | 21 | 4 | 12 | 5 |
| Ciencias Naturales | 21 | 4 | 12 | 5 |
| Inglés | 21 | 8 | 10 | 3 |

Las 16 preguntas iniciales están basadas en los ejemplos explicados del ICFES. Las demás son **originales**, escritas con el formato y las competencias que describe la guía de orientación Saber 11 del ICFES.

## ➕ Agregar más preguntas

Agrega la pregunta en el archivo de su prueba dentro de `src/data/banco/` siguiendo la estructura (el color y el icono se toman de `src/data/pruebas.js` según la prueba). Luego verifica que esté bien construida:

```bash
npm run validar
```

```js
{
  id: 17,                          // Único
  prueba: "Lectura Crítica",       // Nombre de la prueba
  dificultad: "Media",             // "Baja" | "Media" | "Alta"
  contexto: "Texto de contexto...",
  fuente: "Fuente bibliográfica",  // Opcional
  enunciado: "¿Pregunta?",
  opciones: [
    { letra: "A", texto: "Opción A" },
    { letra: "B", texto: "Opción B" },
    { letra: "C", texto: "Opción C" },
    { letra: "D", texto: "Opción D" },
  ],
  respuestaCorrecta: "B",
  explicacion: "Explicación de por qué B es correcta...",
  explicacionOpciones: {
    A: "Por qué A es incorrecta...",
    C: "Por qué C es incorrecta...",
    D: "Por qué D es incorrecta...",
  },
  evalua: "¿Qué habilidad evalúa esta pregunta?",
}
```
