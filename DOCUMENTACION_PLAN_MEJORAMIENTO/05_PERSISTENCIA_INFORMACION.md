# 5. Persistencia de la información

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

## 5.1 Dónde está cada dato
| Dato | Mecanismo | Formato | Ubicación |
|---|---|---|---|
| Cuentas, perfiles, grupos y resultados | Tablas relacionales | Filas; `por_prueba` y `por_habilidad` en `jsonb` | PostgreSQL en Supabase |
| Progreso del estudiante | `localStorage` | JSON, una clave por tipo de dato | Navegador |
| Banco de 600 preguntas | Archivos del código | Módulos JavaScript | `src/data/banco/` |
| Copia del progreso | Archivo que descarga el estudiante | `.json` versión 2 | Su equipo |
| Reporte del grupo | Archivo que descarga el docente | `.csv` | Su equipo |
| Copia de la base | Archivo del administrador | `.json` con SHA-256 | `sena-simulacro/respaldos/`, fuera de Git |
| Archivos de la app | Caché del service worker | Archivos estáticos | Navegador |

## 5.2 Operaciones
| Mecanismo | Escritura | Lectura | Actualización | Eliminación | Responsable |
|---|---|---|---|---|---|
| `perfiles` | Disparador al crear la cuenta | Su dueño | Solo `nombre` | Con la cuenta | `docente.js` |
| `grupos` | Docente activo | Su dueño | Solo `nombre` por la API; la app no lo ofrece | Docente, con confirmación | `docente.js` |
| `resultados` | Función `enviar_resultado` | Docente del grupo, en páginas de 1000 | No se permite | Al borrar el grupo (la API también deja al docente borrar uno propio) | `grupo.js`, `docente.js` |
| `localStorage` | `escribir()`, `escribirVarios()` | `leer()` con validación | Se reemplaza la clave | `borrar()` | `almacenamiento.js` |
| Banco de preguntas | Desarrollador, con revisión | Importación al abrir | Nueva publicación | Nueva publicación | `data/questions.js` |

### Claves de `localStorage`
| Clave | Estructura |
|---|---|
| `saber11.historial.v1` | Lista de hasta 50 intentos: `fecha, total, correctas, porcentaje, global, porPrueba, porHabilidad, modo, segundos` |
| `saber11.enCurso.v1` | Simulacro sin terminar: `preguntas, respuestas, indice, config, fecha` |
| `saber11.seguimiento.v1` | Por pregunta: `{ v, a, f, u, c }` (vistas, aciertos, fallos, última fecha, última correcta) |
| `saber11.marcadas.v1` | Lista de identificadores |
| `saber11.notas.v1` | `{ "id": "texto" }`, hasta 500 caracteres |
| `saber11.retos.v1` | `{ "AAAA-MM-DD": { correctas, total } }` |
| `saber11.preferencias.v1` | Meta, tamaño de texto, contraste y voz |
| `saber11.grupo.v1` | `{ codigo, grupo, estudiante }` |
| `saber11.pendientes.v1` | Hasta 20 resultados por enviar |
| `saber11.tema`, `saber11.bienvenida.v1` | Tema y primera visita |
| `saber11.actividadDocente.v1` | Última actividad del docente, para vencer la sesión |
| `sb-…-auth-token` | Sesión del docente; la administra Supabase |

## 5.3 Justificación
| Criterio | Tablas (cuentas, grupos, resultados) | `localStorage` (progreso) | Archivos (preguntas) |
|---|---|---|---|
| Rendimiento | Índices por docente y por grupo | Inmediato, sin red | Se cargan una vez y quedan en caché |
| Escalabilidad | Crece sin cambiar la app | Unos 5 MB por navegador; por eso hay máximos | Adecuado para cientos de preguntas, no para decenas de miles |
| Mantenimiento | Script SQL versionado | Un solo módulo | Cambios revisados en Git |
| Integridad | Claves, CHECK y transacciones | Validación al leer | `npm run validar` en cada cambio |
| Concurrencia | Varios usuarios a la vez | Un usuario, varias pestañas | Solo lectura |
| Seguridad | RLS por docente | No sale del equipo | Contenido público |
| Recuperación | Script de copia | Archivo de respaldo | Historial de Git |

**Por qué así:** lo que comparten varias personas y necesita permisos va en tablas. El progreso personal va en el navegador, porque el estudiante no tiene cuenta y debe funcionar sin internet. Las preguntas van en archivos porque son iguales para todos, no cambian en uso y deben estar disponibles sin conexión.

`por_prueba` y `por_habilidad` son `jsonb` porque siempre se leen junto con su resultado y nunca se consultan por separado. Sus restricciones CHECK validan el contenido.

## 5.4 Concurrencia
| Situación | Control | Prueba |
|---|---|---|
| El mismo resultado llega dos veces | Índice único y `ON CONFLICT DO NOTHING` | `esquema.test.js` |
| Dos reintentos a la vez | Un solo reintento activo por pestaña; entre pestañas protege la clave única | `grupo.test.js` |
| Se agrega un pendiente mientras se envían otros | La lista se relee antes de quitar cada uno | `grupo.test.js` |
| Dos pestañas crean el mismo grupo | Índice único; la app muestra el error junto al campo | `PanelDocente.test.jsx` |
| Un fallo a mitad de la migración | Una sola transacción | `esquema.sql` |
| Cambio de datos en otra pestaña | Evento `storage` y `useDatos` | |

**Límite:** `localStorage` no tiene transacciones. Si dos pestañas terminan un simulacro en el mismo instante, puede quedar solo uno en el historial local.

## 5.5 Respaldo y recuperación
### Estudiante
*Descargar mi progreso* e *Importar progreso*. El archivo se valida campo por campo y se guarda todo o nada.

### Base de datos
Crear `sena-simulacro/.env.respaldo.local` (Git lo ignora):
```
SUPABASE_URL=https://TU-PROYECTO.supabase.co
SUPABASE_SECRET_KEY=sb_secret_...
```
| Comando | Qué hace |
|---|---|
| `npm run respaldo:bd` | Crea la copia y la verifica |
| `npm run respaldo:bd -- verificar ARCHIVO` | Comprueba la huella SHA-256 |
| `npm run respaldo:bd -- restaurar ARCHIVO` | Muestra qué falta, sin escribir |
| `npm run respaldo:bd -- restaurar ARCHIVO --aplicar` | Inserta solo lo que falta; no cambia ni borra lo existente |

**Copia automática:** en el equipo del responsable, la tarea de Windows "SaberWeb SENA - copia de la base" corre cada día a las 12:00 con la sesión iniciada; si el equipo estaba apagado, corre cuando vuelve a estar disponible. Para crearla en otro equipo: Programador de tareas → Crear tarea básica → Diaria → Programa `node.exe`, argumentos `--env-file=.env.respaldo.local scripts/respaldo-bd.js`, iniciar en la carpeta `sena-simulacro`. Las copias quedan en ese equipo y no se borran solas: conviene guardar otra fuera de él.

La clave secreta se salta los permisos: solo va en ese archivo, nunca con prefijo `VITE_` ni en Vercel. La copia contiene nombres de estudiantes y debe guardarse protegida. No incluye correos ni contraseñas; para una copia total se usa `pg_dump` con la cadena de conexión de Supabase.

## 5.6 Evidencia
- Recuperación: `scripts/respaldo-bd.test.js` copia 2300 resultados, borra el grupo, restaura y comprueba que las filas son idénticas.
- Producción: el 23 de diciembre de 2026 se creó la primera copia (5 perfiles, 2 grupos y 1 resultado), se verificó su huella y la comparación con la base no encontró filas faltantes. Ese día también se ejecutó la tarea programada y su copia se verificó. La restauración con `--aplicar` solo se probó en local.
- Almacenamiento: [captura del envío](evidencias/04-resultado-enviado.png) y [del mismo resultado en el panel](evidencias/05-panel-docente-resultado-recuperado.png).
