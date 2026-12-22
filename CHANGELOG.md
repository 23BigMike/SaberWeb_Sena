# Historial de versiones — SaberWeb SENA

Autor: **MIGUEL ANGEL NARVAEZ MONTUFAR**

## [6.1.0] — 2026-12-22

No cambia la base de datos.

### Agregado
- **¿Olvidaste tu contraseña?**: el docente recibe un enlace en su correo y crea una nueva. Al guardarla se cierran sus otras sesiones.
- Aviso cuando un enlace del correo venció o ya se usó.

### Corregido
- En el servidor de desarrollo, la app borraba los datos del enlace del correo antes de leerlos.

## [6.0.0] — 2026-12-22

Plan de mejoramiento SENA. **Requiere ejecutar `supabase/esquema.sql` en Supabase**; mientras tanto la app sigue funcionando con la base anterior.

### Agregado
- **Usuario y rol siempre visibles** en la barra superior, con acceso a la cuenta y a cerrar sesión.
- **Mi cuenta**: el docente cambia su nombre y su contraseña.
- **Perfiles** con rol y estado: una cuenta suspendida pierde el acceso.
- **Cierre de sesión** a los 30 minutos sin actividad.
- **Copia de la base de datos** con verificación y restauración (`npm run respaldo:bd`).
- **Aviso** cuando el navegador no permite guardar el progreso.
- **Sistema de diseño**: `Boton`, `Campo` y `Aviso`.
- Pruebas de la base de datos en PostgreSQL real; 262 pruebas en total.
- Documentación en `DOCUMENTACION_PLAN_MEJORAMIENTO/`.

### Cambiado
- Los formularios muestran todos los errores junto a cada campo.
- Las contraseñas nuevas exigen 8 caracteres, con letras y números.
- Los colores de las pruebas son un poco más oscuros para que el texto se lea mejor.

### Corregido
- El servidor aceptaba resultados incoherentes, envíos duplicados y grupos repetidos.
- El panel mostraba solo los primeros 1000 resultados de un grupo.
- Un resultado pendiente podía perderse; ahora también se reintenta al volver el internet.
- El panel podía mostrar mensajes internos del servidor.
- Importar un respaldo podía quedar a medias.

## [5.0.0] — 2026-12-21

### Agregado
- **Simulacro completo tipo ICFES**: 50 preguntas (10 por prueba) en modo examen con un reloj general de 50 minutos; al acabarse el tiempo se califica lo respondido.
- **Reto del día**: 5 preguntas diarias, una de cada prueba, iguales para todos los estudiantes ese día, con su propia racha.
- **Notas personales**: el estudiante escribe sus apuntes en cualquier pregunta (revisión y banco), las filtra con "📝 Con nota" y viajan en el respaldo.
- **Lectura en voz alta (🔊 Escuchar)**: lee el contexto, la pregunta y las opciones; en inglés para la prueba de Inglés.
- **Panel de ajustes ⚙️**: tamaño del texto, **alto contraste**, mostrar u ocultar el botón de escuchar y acceso a los atajos de teclado.
- **Guía del examen**: cómo es el Saber 11°, cálculo del puntaje global con ejemplo, qué evalúa cada prueba con consejos por habilidad, estrategias y lista para el día del examen.
- **Compartir resultado (📤)**: usa el menú de compartir del celular o copia el resultado al portapapeles.
- **Bienvenida** en la primera visita (3 pasos) y **ayuda de atajos** con la tecla `?`.
- **Aviso sin conexión** y **estadísticas imprimibles** (🖨️ Imprimir / PDF con encabezado del reporte).
- **Cabeceras de seguridad** para la versión publicada (`vercel.json`): política de seguridad de contenido (CSP), protección contra clickjacking, `nosniff`, política de referencia y permisos; caché permanente para los archivos compilados.
- **Cobertura de pruebas** con `npm run cobertura` (informe en consola y en `coverage/index.html`).
- 20 pruebas automáticas nuevas (22 archivos, 173 pruebas en total), incluida una que verifica que la CSP autorice el script de `index.html`.

### Cambiado
- El botón **Aa** de la barra superior se reemplazó por el panel de ajustes ⚙️.
- El respaldo incluye las notas y los retos del día (sigue siendo compatible con los respaldos anteriores).
- Los repasos guardan su tipo (`inteligente`, `guardadas`, `reto`) en la configuración del intento.
- El pie de página enlaza también a "Mis estadísticas" y a la "Guía del examen".

## [4.0.0] — 2026-12-21

### Agregado
- **Mis estadísticas**: página nueva con 8 indicadores (simulacros, preguntas respondidas, promedio, mejor puntaje global, tiempo por pregunta, porcentaje del banco visto, racha y preguntas guardadas), gráfica de evolución con meta, tabla de datos, aciertos por prueba y por dificultad, banco visto por prueba y las 18 habilidades ordenadas con botón para practicar cada una.
- **Meta de puntaje global**: el estudiante elige su meta (150 a 450) y la ve en la gráfica junto con cuántos puntos le faltan.
- **Registro por pregunta**: cada respuesta (también en los repasos) guarda veces vista, aciertos, fallos y el resultado de la última vez.
- **Repaso inteligente**: arma un repaso con las preguntas falladas, luego las nunca vistas y por último las acertadas hace más tiempo.
- **Preguntas guardadas (⭐)**: botón en el simulacro, en la revisión de resultados y en el banco; se pueden practicar juntas.
- **Banco de preguntas**: filtro por estado (guardadas, falladas, nunca vistas, acertadas), estado de cada pregunta en la lista y botón "Practicar estas" con los resultados filtrados.
- **Tiempo por pregunta**: el simulacro mide cuántos segundos tarda el estudiante en cada respuesta.
- **Tamaño del texto**: botón Aa con tres tamaños (normal, grande, muy grande) que se recuerda y se aplica antes de pintar la página.
- **Navegación con el botón "atrás"** del navegador y direcciones propias para cada página (`?pagina=estadisticas`, `?pagina=banco`, `?pagina=acerca`).
- **Aviso de versión nueva**: cuando se publica una actualización, la app ofrece recargar.
- Atajo "Estadísticas" en la app instalada.
- 19 pruebas automáticas nuevas (153 en total).

### Cambiado
- **Almacenamiento seguro** (`utils/almacenamiento.js`): el historial y los datos nuevos se leen validados, nunca rompen la app si están dañados y avisan a todas las pantallas cuando cambian (se actualizan solas, también entre pestañas).
- **Respaldo versión 2**: incluye historial, registro por pregunta, preguntas guardadas y meta. Se siguen aceptando los respaldos de la versión 1 y se rechazan los de versiones futuras con un mensaje claro.
- **Compilación**: el banco de preguntas y React se separan en archivos propios (ninguno supera 220 kB); el navegador los guarda en caché por separado y desaparece el aviso de archivos grandes.
- "Tu progreso" tiene accesos directos a repaso inteligente, preguntas guardadas y estadísticas.
- "¿Qué encontrarás?" muestra 9 funciones; "Acerca del proyecto" describe 9 módulos.
- Barra superior más ordenada; en pantallas muy pequeñas se oculta la etiqueta SENA.
- Corregido: los filtros del banco se salían de su recuadro en pantallas anchas.
- Caché sin conexión `saber11-v4`.

## [3.0.0] — 2026-12-21

### Agregado
- **Banco de preguntas**: explorador de las 600 preguntas con búsqueda por texto (sin importar tildes), filtros por prueba, dificultad, habilidad y recursos (tabla o gráfica), paginación y explicación completa de cada pregunta. Botón para practicar la habilidad filtrada.
- **Acerca del proyecto**: página con los datos del autor, objetivos, módulos del sistema, contenido del banco, tecnologías y aviso de privacidad.
- **Pie de página** con los créditos del autor en todas las pantallas (excepto durante el simulacro).
- **Logros y racha de práctica**: 12 logros con barra de avance, racha actual, mejor racha y días practicados.
- **Respaldo del progreso**: descargar el historial en un archivo `.json` e importarlo en otro equipo, con validación del archivo y sin duplicar intentos.
- **Reporte imprimible**: botón "Imprimir / PDF" en los resultados, con encabezado del reporte y todas las preguntas desplegadas.
- **Simulacro largo** de 50 preguntas en "Practica a tu manera".
- **Manejo de errores** (`ErrorBoundary`): si una pantalla falla se muestra un mensaje y el historial no se pierde.
- Acceso directo con `?pagina=banco` y `?pagina=acerca`, y atajo "Banco" en la app instalada.
- Documentación del proyecto en [`docs/`](docs/): requisitos, casos de uso, arquitectura, modelo de datos, manual de usuario, manual técnico y plan de pruebas.
- 24 pruebas automáticas nuevas (134 en total).

### Cambiado
- La revisión de cada pregunta se separó en el componente reutilizable `RevisionPregunta`, que ahora también muestra la fuente del texto.
- Barra superior: enlaces a Banco y Acerca; el logo lleva al inicio.
- Metadatos de autoría en `package.json`, `index.html`, `manifest.webmanifest` y archivo `LICENSE`.
- Caché sin conexión `saber11-v3`.

## [2.2.0] — 2026-12-18
- Banco ampliado de 200 a 600 preguntas (120 por prueba).
- Presentación del proyecto.

## [2.1.0] — 2026-12-11
- Modo examen, habilidades a reforzar, pausar y continuar.
- Panel docente con grupos y envío de resultados (Supabase, Row Level Security).
- Botón "Instalar app".

## [2.0.0] — 2026-12-10
- Práctica configurable, puntaje estimado de 0 a 500, modo oscuro, PWA.
- Banco de 200 preguntas con tablas y gráficas.
- Historial, repaso de errores y revisión al final.
- Actualización a React 19 y Vite 8. Revisión automática con GitHub Actions.

## [1.0.0] — 2026-05-30
- Primera versión del simulacro.
