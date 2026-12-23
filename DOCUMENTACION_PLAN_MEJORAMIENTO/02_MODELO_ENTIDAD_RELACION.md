# 2. Modelo entidad-relación

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

![MER](03_DIAGRAMA_MER/mer.png)

Fuente editable: [`mer.mmd`](03_DIAGRAMA_MER/mer.mmd) (Mermaid; se edita en https://mermaid.live o en VS Code). También en draw.io: [`mer.drawio`](03_DIAGRAMA_MER/mer.drawio). Exportado: [`mer.svg`](03_DIAGRAMA_MER/mer.svg) y [`mer.png`](03_DIAGRAMA_MER/mer.png).

Este es el modelo físico de la base de datos. El de **todo el proyecto**, con archivos y datos del navegador, está en [02B_MODELO_RELACIONAL_COMPLETO.md](02B_MODELO_RELACIONAL_COMPLETO.md).

## 2.1 Entidades
| Entidad | Propósito | Quién la administra |
|---|---|---|
| `auth.users` | Cuentas de docentes: correo y contraseña cifrada | Supabase Auth. Tiene más columnas; el MER muestra las que usa el proyecto |
| `perfiles` | Nombre, rol y estado de cada cuenta | El proyecto |
| `grupos` | Grupo de un docente, con su código | El proyecto |
| `resultados` | Resultado de un simulacro enviado a un grupo | El proyecto |

El estudiante no es una entidad: no tiene cuenta, y se guarda como texto en `resultados.estudiante` para tratar los mínimos datos personales posibles. Consecuencia: dos personas con el mismo nombre en un grupo se ven como una sola. Las preguntas tampoco son una tabla: están en archivos (ver [05](05_PERSISTENCIA_INFORMACION.md)).

## 2.2 Diccionario de datos
### `perfiles`
| Campo | Tipo | Obligatorio | Clave | Por defecto | Restricciones |
|---|---|---|---|---|---|
| `id` | uuid | Sí | PK, FK → `auth.users.id` | | `ON DELETE CASCADE` |
| `nombre` | text | Sí | | | `perfiles_nombre_valido` |
| `rol` | text | Sí | | `docente` | `perfiles_rol_valido`: solo `docente` |
| `activo` | boolean | Sí | | `true` | |
| `creado_en` | timestamptz | Sí | | `now()` | |

### `grupos`
| Campo | Tipo | Obligatorio | Clave | Por defecto | Restricciones |
|---|---|---|---|---|---|
| `id` | uuid | Sí | PK | `gen_random_uuid()` | |
| `docente_id` | uuid | Sí | FK → `auth.users.id` | `auth.uid()` | `ON DELETE CASCADE` |
| `nombre` | text | Sí | | | 1 a 60 caracteres, sin espacios al borde ni `< >`; único por docente sin distinguir mayúsculas |
| `codigo` | text | Sí | Única | `generar_codigo()` | `^[A-Z0-9]{4,12}$` |
| `creado_en` | timestamptz | Sí | | `now()` | |

### `resultados`
| Campo | Tipo | Obligatorio | Clave | Por defecto | Restricciones |
|---|---|---|---|---|---|
| `id` | uuid | Sí | PK | `gen_random_uuid()` | |
| `grupo_id` | uuid | Sí | FK → `grupos.id` | | `ON DELETE CASCADE` |
| `estudiante` | text | Sí | | | 2 a 60 caracteres, `nombre_valido()` |
| `total` | integer | Sí | | | 1 a 100 |
| `correctas` | integer | Sí | | | 0 a `total` |
| `porcentaje` | integer | Sí | | | 0 a 100 y corresponde a los aciertos |
| `puntaje_global` | integer | No | | | 0 a 500; existe solo con las 5 pruebas y corresponde a los aciertos (tolerancia de 3 puntos por redondeo) |
| `modo` | text | Sí | | `estudio` | `estudio` o `examen` |
| `por_prueba` | jsonb | Sí | | `{}` | Pruebas conocidas; sus sumas igualan `total` y `correctas`; menos de 4000 bytes |
| `por_habilidad` | jsonb | Sí | | `{}` | Formato de clave válido; sus sumas no superan `total` ni `correctas`; menos de 8000 bytes |
| `creado_en` | timestamptz | Sí | | `now()` | |
| `clave_envio` | uuid | No | Única | | Evita guardar dos veces un envío |

## 2.3 Relaciones
| Relación | Cardinalidad | Integridad |
|---|---|---|
| `auth.users` → `perfiles` | 1 a 0..1 | El disparador `crear_perfil_al_registrarse` crea el perfil con la cuenta. Al borrar la cuenta se borra |
| `auth.users` → `grupos` | 1 a 0..N | Al borrar la cuenta se borran sus grupos |
| `grupos` → `resultados` | 1 a 0..N | Al borrar el grupo se borran sus resultados |

## 2.4 Índices
| Índice | Para qué |
|---|---|
| `grupos_docente_idx` | Grupos de un docente |
| `grupos_docente_nombre_idx` (único) | Impide nombres repetidos por docente |
| `resultados_grupo_fecha_idx` | Resultados de un grupo por fecha |
| `resultados_clave_envio_idx` (único) | Impide envíos duplicados |

## 2.5 Correspondencia con la implementación
- **Con el código:** `supabase/pruebas/mer.test.js` crea la base con `esquema.sql` en PostgreSQL y compara tablas, columnas, tipos, claves y obligatoriedad con `mer.mmd`. Si difieren, `npm test` falla.
- **Con producción:** `esquema.sql` se ejecutó el 22 de diciembre de 2026. Se comprobó en línea, solo leyendo, que existen `perfiles` con sus columnas y `resultados.clave_envio`. Ese día se comparó la estructura (columnas y tipos, nombres de restricciones e índices, políticas y permisos de funciones) con la del esquema en local, y es idéntica: [resultado](evidencias/verificacion-produccion.json). Para ver las definiciones completas está `supabase/verificacion.sql`, que solo lee.

## 2.6 Diferencias corregidas
| Diferencia | Decisión |
|---|---|
| No había dónde guardar nombre y rol | Tabla nueva `perfiles` |
| Faltaba identificar cada envío | Columna `clave_envio` |
| El modelo no mostraba restricciones | Agregadas al MER y al diccionario |

No se eliminó ninguna tabla, columna, relación ni fila.
