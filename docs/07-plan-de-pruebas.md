# 7. Plan de pruebas

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · **Versión:** 6.1.0

## 7.1 Estrategia

| Nivel | Herramienta | Qué cubre |
|---|---|---|
| Análisis estático | ESLint | Errores de código y reglas de React Hooks |
| Validación de contenido | `scripts/validar-preguntas.js` | Las 600 preguntas: campos, opciones, respuesta, tablas, gráficas, habilidades |
| Unitarias | Vitest | Funciones de `utils/` y `data/` |
| Integración / componentes | Vitest + Testing Library + jsdom | Pantallas completas y flujos del usuario |
| Integración continua | GitHub Actions | Todo lo anterior + compilación en cada cambio |
| Manual | Navegador y celular | Diseño adaptable, instalación PWA, impresión, panel docente con Supabase |

## 7.2 Archivos de prueba automática (29 archivos, 274 pruebas)

| Archivo | Qué prueba |
|---|---|
| `App.test.jsx` | Portada, simulacro estándar completo, práctica configurada, modo oscuro, continuar y descartar, habilidades a reforzar |
| `components/Quiz.test.jsx` | Temporizador, tiempo agotado, doble clic, respuesta con teclado |
| `components/ModoExamen.test.jsx` | Cambiar respuesta, respuestas ocultas hasta el final |
| `components/Recursos.test.jsx` | Tablas y gráficas |
| `components/InstalarApp.test.jsx` | Botón de instalación |
| `components/PanelDocente.test.jsx` | Panel docente con Supabase simulado |
| `components/RecuperarClave.test.jsx` | Recuperar la contraseña con el enlace del correo |
| `components/Paginas.test.jsx` | Créditos del autor, "Acerca", banco de preguntas (filtros, explicación, sin resultados) |
| `utils/seleccion.test.js` | Selección equilibrada, mezcla de opciones |
| `utils/puntaje.test.js` | Puntaje por prueba y global |
| `utils/historial.test.js` | Guardar, resumir y borrar historial |
| `utils/enCurso.test.jsx` | Pausar y continuar |
| `utils/grupo.test.js` | Unirse, enviar y reintentar pendientes |
| `utils/logros.test.js` | Racha y logros |
| `utils/respaldo.test.js` | Crear, validar, combinar e importar respaldos |
| `utils/busqueda.test.js` | Búsqueda sin tildes, filtros, paginación |
| `data/habilidades.test.js` | Asignación de habilidades |
| `utils/seguimiento.test.js` | Registro por pregunta, datos dañados, combinación, cobertura, repaso inteligente |
| `utils/marcadas.test.js` | Preguntas guardadas, preferencias y almacenamiento seguro |
| `components/Version4.test.jsx` | ⭐ en el simulacro, tiempo por respuesta, estadísticas, repaso inteligente, botón atrás, tamaño de texto, banco por estado |
| `components/Version5.test.jsx` | Simulacro completo y reloj general, reto del día, bienvenida, atajos con ?, alto contraste, sin conexión, guía, notas, compartir |
| `utils/retoDiario.test.js` | Preguntas del día, racha de retos, notas, texto para compartir y lectura en voz alta |
| `components/Identidad.test.jsx` | Usuario y rol visibles con cada perfil, unirse a un grupo |
| `utils/validaciones.test.js` | Reglas de los formularios, mensajes y permisos por rol |
| `utils/persistencia.test.jsx` | Guardado todo o nada, datos alterados y aviso de fallo |
| `supabase/pruebas/esquema.test.js` | Permisos, RLS, restricciones, concurrencia y migración en PostgreSQL |
| `supabase/pruebas/mer.test.js` | El MER coincide con la base de datos |
| `scripts/respaldo-bd.test.js` | Copiar, verificar y restaurar la base |
| `seguridad.test.js` | La CSP de `vercel.json` autoriza el script de `index.html` y bloquea marcos y objetos |

## 7.3 Casos de prueba principales

| ID | Caso | Pasos | Resultado esperado | Estado |
|---|---|---|---|---|
| CP-01 | Simulacro estándar | Comenzar → responder 10 | Resultados con puntaje / 500 | ✅ |
| CP-02 | Práctica de una prueba | Dejar solo Matemáticas, 20 preguntas | 20 preguntas de Matemáticas | ✅ |
| CP-03 | Tiempo agotado | Esperar 60 s | Pregunta sin responder, incorrecta | ✅ |
| CP-04 | Modo examen | Elegir, cambiar opción | No se muestra si es correcta hasta el final | ✅ |
| CP-05 | Continuar simulacro | Salir a mitad y volver | Aparece "Continuar" en la pregunta donde iba | ✅ |
| CP-06 | Puntaje global | Responder con las 5 pruebas | Global con pesos 3-3-3-3-1 | ✅ |
| CP-07 | Repaso de errores | Fallar y pulsar "Repasar" | Solo las falladas, no se guarda en historial | ✅ |
| CP-08 | Racha | Intentos en días seguidos | Racha actual y mejor racha correctas | ✅ |
| CP-09 | Respaldo inválido | Importar un archivo cualquiera | Mensaje de error, historial sin cambios | ✅ |
| CP-10 | Respaldo válido | Importar respaldo con intentos repetidos | Se combinan sin duplicar | ✅ |
| CP-11 | Búsqueda sin tildes | Buscar "matematicas" | Encuentra "Matemáticas" | ✅ |
| CP-12 | Banco sin resultados | Buscar texto inexistente | Mensaje "No hay preguntas…" | ✅ |
| CP-13 | Créditos | Abrir la app | Pie de página con MIGUEL ANGEL NARVAEZ MONTUFAR | ✅ |
| CP-14 | Unirse a grupo | Código válido + nombre | Grupo guardado, resultados enviados | ✅ |
| CP-15 | Sin internet | Terminar simulacro sin conexión | Resultado pendiente, se envía después | ✅ |
| CP-16 | Banco válido | `npm run validar` | 600 preguntas válidas | ✅ |
| CP-17 | Guardar pregunta | Pulsar ☆ en el simulacro | Queda en guardadas y la estrella se marca | ✅ |
| CP-18 | Registro por pregunta | Terminar un simulacro | 10 preguntas en el registro, con tiempo | ✅ |
| CP-19 | Estadísticas | Abrir Estadísticas con datos | Indicadores, gráfica y tabla | ✅ |
| CP-20 | Estadísticas vacías | Abrir sin simulacros | Invitación a hacer el primero | ✅ |
| CP-21 | Repaso inteligente | Pulsar el botón | Repaso de 10 con falladas y nuevas primero | ✅ |
| CP-22 | Botón atrás | Abrir Acerca y pulsar atrás | Vuelve a la portada | ✅ |
| CP-23 | Tamaño de texto | Pulsar Aa | Cambia a grande y se recuerda | ✅ |
| CP-24 | Banco por estado | Guardar una y filtrar Guardadas | 1 resultado; "Practicar estas" la usa | ✅ |
| CP-25 | Datos dañados | Guardar texto inválido en el registro | Se descarta sin errores | ✅ |
| CP-26 | Respaldo v2 | Exportar, borrar e importar | Se restauran guardadas y registro | ✅ |
| CP-27 | Simulacro completo | Iniciar y dejar acabar el reloj | Califica lo respondido; el resto queda sin responder | ✅ |
| CP-28 | Reto del día | Responder las 5 preguntas | Se guarda el reto y la tarjeta muestra "¡Completado!" | ✅ |
| CP-29 | Notas | Agregar nota y filtrar "Con nota" | 1 resultado con la nota | ✅ |
| CP-30 | Alto contraste | ⚙️ → Alto contraste | Se aplica `data-contraste="alto"` | ✅ |
| CP-31 | Atajos | Pulsar ? y luego Escape | Se abre y se cierra la ayuda | ✅ |
| CP-32 | Seguridad | Abrir la versión compilada con la CSP | 0 bloqueos y 0 errores en consola | ✅ |

## 7.4 Resultados de la última ejecución

```
npm run lint      → sin errores
npm run validar   → Banco de preguntas: 600 en total · ✓ Todas las preguntas son válidas
npm test          → Test Files 29 passed (29) · Tests 274 passed (274)
npm run cobertura → líneas 87 % · instrucciones 86 % · funciones 84 % · ramas 81 %
npm run build     → ✓ compilado, sin avisos de tamaño (archivo más grande: 219 kB)
```

Casos del plan de mejoramiento (PM-01 a PM-23): [10_PLAN_DE_PRUEBAS.md](../DOCUMENTACION_PLAN_MEJORAMIENTO/10_PLAN_DE_PRUEBAS.md).

## 7.5 Pruebas manuales recomendadas

- Celular (Android y iPhone): diseño, instalación, uso sin internet.
- Modo oscuro en todas las pantallas.
- Navegación solo con teclado (Tab, Enter, A–D).
- Impresión del reporte de resultados en "Guardar como PDF".
- Panel docente con un proyecto real de Supabase.
