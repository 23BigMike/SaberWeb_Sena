# 4. Modelo de datos

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR

![Modelo relacional](modelo-relacional.png)

## 4.1 Base de datos (Supabase / PostgreSQL)

Script completo: [`sena-simulacro/supabase/esquema.sql`](../sena-simulacro/supabase/esquema.sql)

```mermaid
erDiagram
  AUTH_USERS ||--o{ GRUPOS : "crea"
  GRUPOS ||--o{ RESULTADOS : "recibe"
  AUTH_USERS { uuid id PK }
  GRUPOS {
    uuid id PK
    uuid docente_id FK
    text nombre
    text codigo UK
    timestamptz creado_en
  }
  RESULTADOS {
    uuid id PK
    uuid grupo_id FK
    text estudiante
    int total
    int correctas
    int porcentaje
    int puntaje_global
    text modo
    jsonb por_prueba
    jsonb por_habilidad
    timestamptz creado_en
  }
```

### Tabla `grupos`
| Campo | Tipo | Restricciones |
|---|---|---|
| `id` | uuid | PK, `gen_random_uuid()` |
| `docente_id` | uuid | FK → `auth.users(id)`, `ON DELETE CASCADE`, por defecto `auth.uid()` |
| `nombre` | text | 1 a 60 caracteres |
| `codigo` | text | Único, `^[A-Z0-9]{4,12}$`, generado por `generar_codigo()` (6 caracteres sin letras confusas) |
| `creado_en` | timestamptz | `now()` |

### Tabla `resultados`
| Campo | Tipo | Restricciones |
|---|---|---|
| `id` | uuid | PK |
| `grupo_id` | uuid | FK → `grupos(id)`, `ON DELETE CASCADE` |
| `estudiante` | text | 2 a 60 caracteres |
| `total` | int | 1 a 100 |
| `correctas` | int | 0 a `total` |
| `porcentaje` | int | 0 a 100 |
| `puntaje_global` | int | 0 a 500, opcional |
| `modo` | text | `estudio` o `examen` |
| `por_prueba` | jsonb | < 4000 bytes |
| `por_habilidad` | jsonb | < 8000 bytes |
| `creado_en` | timestamptz | `now()` |

### Funciones
| Función | Quién la usa | Qué hace |
|---|---|---|
| `generar_codigo()` | Docente | Genera el código del grupo. |
| `grupo_por_codigo(p_codigo)` | Estudiante (anónimo) | Devuelve solo el nombre del grupo si el código existe. |
| `enviar_resultado(...)` | Estudiante (anónimo) | Inserta un resultado en el grupo del código. |

### Políticas de seguridad (RLS)
- El docente ve, crea, edita y borra **solo sus grupos** (`docente_id = auth.uid()`).
- El docente ve y borra **solo resultados de sus grupos**.
- El estudiante no tiene acceso directo a las tablas: solo a las dos funciones.

## 4.2 Datos en el navegador (`localStorage`)

| Clave | Contenido |
|---|---|
| `saber11.historial.v1` | Lista de intentos (máx. 50): fecha, total, correctas, porcentaje, puntaje global, aciertos por prueba y por habilidad, modo. |
| `saber11.enCurso.v1` | Simulacro sin terminar: preguntas, respuestas, índice actual, configuración. |
| `saber11.grupo.v1` | Grupo al que se unió el estudiante (código, nombre del grupo, nombre del estudiante). |
| `saber11.pendientes.v1` | Resultados que no se pudieron enviar por falta de internet. |
| `saber11.tema` | `claro` u `oscuro`. |
| `saber11.seguimiento.v1` | Registro por pregunta: `{ "<id>": { v, a, f, u, c } }` — veces vista, aciertos, fallos, fecha de la última vez y si acertó la última vez. |
| `saber11.marcadas.v1` | Lista de ids de preguntas guardadas (máx. 300). |
| `saber11.preferencias.v1` | `{ meta, texto, contraste, voz }`: meta de puntaje global (0–500), tamaño de texto (`normal`, `grande`, `muy-grande`), alto contraste (sí/no) y botón de escuchar (sí/no). |
| `saber11.retos.v1` | Retos del día: `{ "AAAA-MM-DD": { correctas, total } }` (últimos 120 días). |
| `saber11.notas.v1` | Notas personales: `{ "<id>": "texto" }` (máx. 500 caracteres cada una). |
| `saber11.bienvenida.v1` | Fecha en que se vio la bienvenida (si no existe, se muestra). |

Además, cada intento del historial guarda `segundos`: el tiempo total que tardó en responder.

### Formato del respaldo (`saberweb-progreso-AAAA-MM-DD.json`)
```json
{
  "formato": "saberweb-sena/respaldo",
  "version": 2,
  "app": "SaberWeb SENA 5.0.0",
  "autor": "MIGUEL ANGEL NARVAEZ MONTUFAR",
  "exportado": "2026-12-21T15:00:00.000Z",
  "historial": [ { "fecha": "...", "total": 10, "correctas": 7, "porcentaje": 70, "global": 352, "porPrueba": {}, "porHabilidad": {}, "modo": "estudio", "segundos": 312 } ],
  "seguimiento": { "12": { "v": 2, "a": 1, "f": 1, "u": "...", "c": false } },
  "marcadas": [12, 48],
  "preferencias": { "meta": 320, "texto": "normal" }
}
```

Los respaldos de la versión 1 (solo `historial`) se siguen pudiendo importar. Al importar, el historial se une sin duplicar, en el registro por pregunta gana el dato más reciente y las preguntas guardadas se suman.


## 4.3 Estructura de una pregunta del banco

| Campo | Obligatorio | Descripción |
|---|---|---|
| `id` | Sí | Número único |
| `prueba` | Sí | Una de las 5 pruebas |
| `dificultad` | Sí | `Baja`, `Media` o `Alta` |
| `contexto`, `fuente` | No | Texto de lectura y su fuente |
| `tabla`, `grafica` | No | Recursos (23 preguntas con tabla y 25 con gráfica) |
| `enunciado` | Sí | La pregunta |
| `opciones` | Sí | Al menos 3 opciones (normalmente A–D), sin letras repetidas |
| `respuestaCorrecta` | Sí | Letra correcta |
| `explicacion` | Sí | Por qué es correcta |
| `explicacionOpciones` | Recomendado | Por qué cada opción incorrecta no lo es |
| `evalua` | Recomendado | Qué habilidad evalúa |
| `habilidad` | En el banco de repaso | Clave de una de las 18 habilidades |
