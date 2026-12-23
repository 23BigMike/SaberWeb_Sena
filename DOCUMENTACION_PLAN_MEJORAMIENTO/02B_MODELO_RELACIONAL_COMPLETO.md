# 2B. Modelo relacional completo

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.0.0

![Modelo relacional completo](03_DIAGRAMA_MER/modelo-relacional-completo.svg)

Archivos: [editable en draw.io](03_DIAGRAMA_MER/modelo-relacional-completo.drawio) · [DBML para mover las tablas en dbdiagram.io](03_DIAGRAMA_MER/modelo-relacional-completo.dbml) · [editable (Mermaid)](03_DIAGRAMA_MER/modelo-relacional-completo.mmd) · [SVG](03_DIAGRAMA_MER/modelo-relacional-completo.svg) · [PNG](03_DIAGRAMA_MER/modelo-relacional-completo.png)

## Cómo leerlo
Reúne **toda** la información del proyecto: 29 entidades, 141 campos y 31 relaciones.

| Color | Dónde está | Entidades |
|---|---|---|
| Azul | Base de datos (PostgreSQL) | 4 |
| Morado | Dentro de una columna jsonb de `resultados` | 2 |
| Verde | Archivos de la aplicación | 9 |
| Naranja | Navegador (localStorage) | 14 |

**Solo las azules son tablas de la base de datos.** Las demás existen en el proyecto como JSON o archivos y aquí se muestran en forma relacional. Entre almacenes distintos, las claves foráneas son lógicas: PostgreSQL no las hace cumplir. Los campos `pregunta_id`, `resultado_id`, `intento_fecha`, `simulacro_fecha` y `orden` representan la posición o la clave dentro del JSON. El modelo físico de la base está en [02](02_MODELO_ENTIDAD_RELACION.md).

`preferencias` y `estado_local` no tienen clave primaria porque hay un solo registro por navegador. Esas dos, `retos` y `logros` no tienen relaciones.

## Esquema relacional
- **auth_users** (<u>id</u>, email, raw_user_meta_data)
- **perfiles** (<u>id</u>*, nombre, rol, activo, creado_en)
- **grupos** (<u>id</u>, docente_id*, nombre, codigo, creado_en)
- **resultados** (<u>id</u>, grupo_id*, estudiante, total, correctas, porcentaje, puntaje_global, modo*, creado_en, clave_envio)
- **resultado_pruebas** (<u>resultado_id</u>*, <u>prueba</u>*, correctas, total)
- **resultado_habilidades** (<u>resultado_id</u>*, <u>habilidad</u>*, correctas, total)
- **pruebas** (<u>nombre</u>, icono, color, bg, peso)
- **habilidades** (<u>clave</u>, prueba*, nombre, consejo)
- **preguntas** (<u>id</u>, prueba*, habilidad*, dificultad, contexto, fuente, enunciado, respuestaCorrecta*, explicacion, evalua)
- **opciones** (<u>pregunta_id</u>*, <u>letra</u>, texto, explicacion)
- **tablas_pregunta** (<u>pregunta_id</u>*, titulo, encabezados, filas)
- **graficas_pregunta** (<u>pregunta_id</u>*, tipo, titulo, etiquetas, ejeY, unidad)
- **series_grafica** (<u>pregunta_id</u>*, <u>nombre</u>, valores)
- **modos** (<u>clave</u>, nombre, icono, descripcion)
- **logros** (<u>clave</u>, icono, titulo, desc, meta)
- **intentos** (<u>fecha</u>, total, correctas, porcentaje, global, modo*, segundos)
- **intento_pruebas** (<u>intento_fecha</u>*, <u>prueba</u>*, correctas, total)
- **intento_habilidades** (<u>intento_fecha</u>*, <u>habilidad</u>*, correctas, total)
- **simulacro_en_curso** (<u>fecha</u>, modo*, config, esRepaso, indice, seleccion, restante)
- **simulacro_preguntas** (<u>simulacro_fecha</u>*, <u>orden</u>, pregunta_id*, opciones)
- **respuestas** (<u>simulacro_fecha</u>*, <u>orden</u>*, pregunta_id*, seleccionada, respuestaCorrecta, correcta, segundos)
- **seguimiento** (<u>pregunta_id</u>*, v, a, f, u, c)
- **marcadas** (<u>pregunta_id</u>*)
- **notas** (<u>pregunta_id</u>*, texto)
- **retos** (<u>dia</u>, correctas, total)
- **preferencias** (meta, texto, contraste, voz)
- **membresia_grupo** (<u>codigo</u>*, grupo, estudiante)
- **envios_pendientes** (<u>p_clave</u>, p_codigo*, p_estudiante, p_total, p_correctas, p_porcentaje, p_global, p_modo*, p_por_prueba, p_por_habilidad)
- **estado_local** (tema, bienvenida, actividadDocente)

Subrayado: clave primaria. Asterisco: clave foránea.

## Relaciones
| Entidad | Cardinalidad | Entidad | Clave foránea |
|---|---|---|---|
| auth_users | 1 a 0..1 | perfiles | `id` |
| auth_users | 1 a 0..N | grupos | `docente_id` |
| grupos | 1 a 0..N | resultados | `grupo_id` |
| resultados | 1 a 0..N | resultado_pruebas | `resultado_id` |
| resultados | 1 a 0..N | resultado_habilidades | `resultado_id` |
| pruebas | 1 a 0..N | resultado_pruebas | `prueba` |
| habilidades | 1 a 0..N | resultado_habilidades | `habilidad` |
| pruebas | 1 a 1..N | habilidades | `prueba` |
| pruebas | 1 a 1..N | preguntas | `prueba` |
| habilidades | 1 a 1..N | preguntas | `habilidad` |
| preguntas | 1 a 1..N | opciones | `pregunta_id` |
| preguntas | 1 a 0..1 | tablas_pregunta | `pregunta_id` |
| preguntas | 1 a 0..1 | graficas_pregunta | `pregunta_id` |
| graficas_pregunta | 1 a 1..N | series_grafica | `pregunta_id` |
| modos | 1 a 0..N | resultados | `modo` |
| modos | 1 a 0..N | intentos | `modo` |
| modos | 1 a 0..N | simulacro_en_curso | `modo` |
| modos | 1 a 0..N | envios_pendientes | `p_modo` |
| intentos | 1 a 1..N | intento_pruebas | `intento_fecha` |
| intentos | 1 a 0..N | intento_habilidades | `intento_fecha` |
| pruebas | 1 a 0..N | intento_pruebas | `prueba` |
| habilidades | 1 a 0..N | intento_habilidades | `habilidad` |
| simulacro_en_curso | 1 a 1..N | simulacro_preguntas | `simulacro_fecha` |
| preguntas | 1 a 0..N | simulacro_preguntas | `pregunta_id` |
| simulacro_preguntas | 1 a 0..1 | respuestas | `simulacro_fecha, orden` |
| preguntas | 1 a 0..N | respuestas | `pregunta_id` |
| preguntas | 1 a 0..1 | seguimiento | `pregunta_id` |
| preguntas | 1 a 0..1 | marcadas | `pregunta_id` |
| preguntas | 1 a 0..1 | notas | `pregunta_id` |
| grupos | 1 a 0..N | membresia_grupo | `codigo` |
| grupos | 1 a 0..N | envios_pendientes | `p_codigo` |

La letra de `preguntas.respuestaCorrecta` corresponde a una de las `opciones` de la misma pregunta; no se dibuja aparte para no repetir la línea.

## Diccionario
### Base de datos (PostgreSQL)
#### auth_users
Cuentas de docentes. **Ubicación:** Tabla de Supabase Auth (columnas que usa el proyecto).

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| id | uuid | PK | Identificador de la cuenta |
| email | text |  | Correo |
| raw_user_meta_data | jsonb |  | Nombre escrito al registrarse |

#### perfiles
Nombre, rol y estado de cada cuenta. **Ubicación:** Tabla `perfiles`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| id | uuid | PK, FK | auth_users.id |
| nombre | text |  | 2 a 60 caracteres |
| rol | text |  | Solo docente |
| activo | boolean |  | true por defecto |
| creado_en | timestamptz |  | Fecha de creación |

#### grupos
Grupos de cada docente. **Ubicación:** Tabla `grupos`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| id | uuid | PK | Identificador |
| docente_id | uuid | FK | auth_users.id |
| nombre | text |  | 1 a 60, único por docente |
| codigo | text | UK | 4 a 12 letras o números |
| creado_en | timestamptz |  | Fecha de creación |

#### resultados
Simulacros enviados al docente. **Ubicación:** Tabla `resultados`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| id | uuid | PK | Identificador |
| grupo_id | uuid | FK | grupos.id |
| estudiante | text |  | 2 a 60 caracteres |
| total | integer |  | 1 a 100 |
| correctas | integer |  | 0 a total |
| porcentaje | integer |  | 0 a 100 |
| puntaje_global | integer |  | Opcional, 0 a 500 |
| modo | text | FK | modos.clave |
| creado_en | timestamptz |  | Fecha de envío |
| clave_envio | uuid | UK | Opcional, evita duplicados |

### Dentro de una columna jsonb
#### resultado_pruebas
Aciertos de un resultado por prueba. **Ubicación:** Columna `resultados.por_prueba` (jsonb).

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| resultado_id | uuid | PK, FK | resultados.id |
| prueba | text | PK, FK | pruebas.nombre |
| correctas | integer |  | 0 a total |
| total | integer |  | Mayor que 0 |

#### resultado_habilidades
Aciertos de un resultado por habilidad. **Ubicación:** Columna `resultados.por_habilidad` (jsonb).

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| resultado_id | uuid | PK, FK | resultados.id |
| habilidad | text | PK, FK | habilidades.clave |
| correctas | integer |  | 0 a total |
| total | integer |  | Mayor que 0 |

### Archivos de la aplicación
#### pruebas
Las 5 pruebas del Saber 11°. **Ubicación:** `src/data/pruebas.js` y pesos en `utils/puntaje.js`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| nombre | text | PK | Nombre de la prueba |
| icono | text |  | Emoji |
| color | text |  | Color principal |
| bg | text |  | Color de fondo |
| peso | integer |  | 3, o 1 en Inglés |

#### habilidades
Las 18 habilidades evaluadas. **Ubicación:** `src/data/habilidades.js`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| clave | text | PK | Por ejemplo lc-contenido |
| prueba | text | FK | pruebas.nombre |
| nombre | text |  | Nombre visible |
| consejo | text |  | Cómo mejorar |

#### preguntas
Banco de 600 preguntas. **Ubicación:** `src/data/questions.js` y `src/data/banco/`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| id | integer | PK | Número único |
| prueba | text | FK | pruebas.nombre |
| habilidad | text | FK | habilidades.clave |
| dificultad | text |  | Baja, Media o Alta |
| contexto | text |  | Opcional |
| fuente | text |  | Opcional |
| enunciado | text |  | La pregunta |
| respuestaCorrecta | text | FK | opciones.letra |
| explicacion | text |  | Por qué es correcta |
| evalua | text |  | Qué evalúa |

#### opciones
Las 2319 opciones de respuesta. **Ubicación:** `opciones` y `explicacionOpciones` de cada pregunta.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| pregunta_id | integer | PK, FK | preguntas.id |
| letra | text | PK | A, B, C o D |
| texto | text |  | Texto de la opción |
| explicacion | text |  | Opcional, por qué no es correcta |

#### tablas_pregunta
Tabla de datos de 23 preguntas. **Ubicación:** `tabla` de la pregunta.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| pregunta_id | integer | PK, FK | preguntas.id |
| titulo | text |  | Título |
| encabezados | lista |  | Columnas |
| filas | matriz |  | Datos |

#### graficas_pregunta
Gráfica de 25 preguntas. **Ubicación:** `grafica` de la pregunta.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| pregunta_id | integer | PK, FK | preguntas.id |
| tipo | text |  | Tipo de gráfica |
| titulo | text |  | Título |
| etiquetas | lista |  | Eje horizontal |
| ejeY | text |  | Opcional |
| unidad | text |  | Opcional |

#### series_grafica
Series de datos de cada gráfica. **Ubicación:** `grafica.series`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| pregunta_id | integer | PK, FK | graficas_pregunta.pregunta_id |
| nombre | text | PK | Nombre de la serie |
| valores | lista |  | Números |

#### modos
Modos de práctica. **Ubicación:** `MODOS` en `src/data/pruebas.js`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| clave | text | PK | estudio o examen |
| nombre | text |  | Nombre visible |
| icono | text |  | Emoji |
| descripcion | text |  | Cómo funciona |

#### logros
Los 12 logros; el avance se calcula del historial y no se guarda. **Ubicación:** `src/utils/logros.js`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| clave | text | PK | Por ejemplo racha-7 |
| icono | text |  | Emoji |
| titulo | text |  | Nombre visible |
| desc | text |  | Qué hay que hacer |
| meta | integer |  | Valor para obtenerlo |

### Navegador (localStorage)
#### intentos
Historial de simulacros, máximo 50. **Ubicación:** `saber11.historial.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| fecha | datetime | PK | Momento en que terminó |
| total | integer |  | Mayor que 0 |
| correctas | integer |  | 0 a total |
| porcentaje | integer |  | 0 a 100 |
| global | integer |  | Opcional, 0 a 500 |
| modo | text | FK | modos.clave |
| segundos | integer |  | Tiempo total |

#### intento_pruebas
Aciertos de un intento por prueba. **Ubicación:** `porPrueba` del intento.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| intento_fecha | datetime | PK, FK | intentos.fecha |
| prueba | text | PK, FK | pruebas.nombre |
| correctas | integer |  | 0 a total |
| total | integer |  | Mayor que 0 |

#### intento_habilidades
Aciertos de un intento por habilidad. **Ubicación:** `porHabilidad` del intento.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| intento_fecha | datetime | PK, FK | intentos.fecha |
| habilidad | text | PK, FK | habilidades.clave |
| correctas | integer |  | 0 a total |
| total | integer |  | Mayor que 0 |

#### simulacro_en_curso
Simulacro sin terminar; hay máximo uno y vence a los 7 días. **Ubicación:** `saber11.enCurso.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| fecha | datetime | PK | Último guardado |
| modo | text | FK | modos.clave (config) |
| config | objeto |  | Pruebas, dificultad, cantidad, tiempo |
| esRepaso | boolean |  | Si es un repaso |
| indice | integer |  | Pregunta actual |
| seleccion | text |  | Opcional, letra marcada |
| restante | integer |  | Opcional, segundos |

#### simulacro_preguntas
Preguntas elegidas, con sus opciones mezcladas. **Ubicación:** `preguntas` del simulacro.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| simulacro_fecha | datetime | PK, FK | simulacro_en_curso.fecha |
| orden | integer | PK | Posición |
| pregunta_id | integer | FK | preguntas.id |
| opciones | lista |  | En el orden mostrado |

#### respuestas
Respuestas dadas en el simulacro. El JSON repite además enunciado, prueba, dificultad y habilidad de la pregunta. **Ubicación:** `respuestas` del simulacro.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| simulacro_fecha | datetime | PK, FK | simulacro_preguntas |
| orden | integer | PK, FK | simulacro_preguntas |
| pregunta_id | integer | FK | preguntas.id |
| seleccionada | text |  | Opcional, letra elegida |
| respuestaCorrecta | text |  | Letra correcta |
| correcta | boolean |  | Si acertó |
| segundos | integer |  | 0 a 600 |

#### seguimiento
Registro de cada pregunta respondida. **Ubicación:** `saber11.seguimiento.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| pregunta_id | integer | PK, FK | preguntas.id |
| v | integer |  | Veces vista |
| a | integer |  | Aciertos |
| f | integer |  | Fallos |
| u | datetime |  | Última vez |
| c | boolean |  | Si acertó la última vez |

#### marcadas
Preguntas guardadas, máximo 300. **Ubicación:** `saber11.marcadas.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| pregunta_id | integer | PK, FK | preguntas.id |

#### notas
Notas personales. **Ubicación:** `saber11.notas.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| pregunta_id | integer | PK, FK | preguntas.id |
| texto | text |  | Máximo 500 caracteres |

#### retos
Reto de cada día. **Ubicación:** `saber11.retos.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| dia | date | PK | AAAA-MM-DD |
| correctas | integer |  | 0 a total |
| total | integer |  | Mayor que 0 |

#### preferencias
Ajustes del estudiante. **Ubicación:** `saber11.preferencias.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| meta | integer |  | 0 a 500, por defecto 300 |
| texto | text |  | normal, grande o muy-grande |
| contraste | boolean |  | Alto contraste |
| voz | boolean |  | Botón de escuchar |

#### membresia_grupo
Grupo al que se unió el estudiante. **Ubicación:** `saber11.grupo.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| codigo | text | PK, FK | grupos.codigo |
| grupo | text |  | Nombre del grupo |
| estudiante | text |  | Nombre del estudiante |

#### envios_pendientes
Resultados sin enviar, máximo 20. **Ubicación:** `saber11.pendientes.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| p_clave | uuid | PK | Pasa a resultados.clave_envio |
| p_codigo | text | FK | grupos.codigo |
| p_estudiante | text |  | Nombre |
| p_total | integer |  | Preguntas |
| p_correctas | integer |  | Aciertos |
| p_porcentaje | integer |  | 0 a 100 |
| p_global | integer |  | Opcional |
| p_modo | text | FK | modos.clave |
| p_por_prueba | objeto |  | Aciertos por prueba |
| p_por_habilidad | objeto |  | Aciertos por habilidad |

#### estado_local
Datos sueltos de la aplicación, una clave cada uno. **Ubicación:** `saber11.tema`, `saber11.bienvenida.v1`, `saber11.actividadDocente.v1`.

| Campo | Tipo | Clave | Descripción |
|---|---|---|---|
| tema | text |  | claro u oscuro |
| bienvenida | text |  | Si ya se mostró |
| actividadDocente | integer |  | Última actividad, para cerrar sesión |
