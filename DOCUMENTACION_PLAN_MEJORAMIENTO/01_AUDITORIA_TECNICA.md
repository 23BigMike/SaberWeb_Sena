# 1. Auditoría técnica

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

Estado revisado: versión 5.0.0 (commit `31490f5`), con el árbol de Git limpio. La auditoría fue de solo lectura.

## 1.1 Tecnologías
| Parte | Tecnología |
|---|---|
| Frontend | React 19, Vite 8, JavaScript, CSS propio, PWA con service worker |
| Backend | Supabase: PostgreSQL, Auth, API REST, funciones y Row Level Security (RLS). No hay servidor propio |
| Publicación | Vercel (archivos estáticos) y GitHub Actions (revisión de cada cambio) |
| Pruebas | Vitest, Testing Library, ESLint |

## 1.2 Línea base antes de modificar
| Comprobación | Resultado |
|---|---|
| `npm run lint` | Sin errores |
| `npm run validar` | 600 preguntas válidas |
| `npm test` | 22 archivos, 173 pruebas superadas |
| `npm run build` | Compiló |
| `npm audit` | 0 vulnerabilidades |

## 1.3 Diagnóstico
| Área | Estado inicial | Hallazgo |
|---|---|---|
| Aislamiento entre docentes (RLS) | Correcto | Un docente no podía leer ni borrar lo de otro |
| Estudiante sin acceso a tablas | Correcto | Verificado también en producción, solo leyendo: `grupos` y `resultados` responden 42501 |
| Cabeceras de seguridad y CSP | Correcto | |
| MER | Parcial | Diagrama sin perfiles, sin restricciones y sin forma de comprobar que coincidía |
| Arquitectura | Parcial | Sin justificación de la persistencia, sin matriz de riesgos |
| Validaciones | Parcial | Ver 1.4 |
| Interfaz | Parcial | Más de 20 estilos de botón, 2 de tabla y varios de alerta; textos con poco contraste |
| Identidad del usuario | Parcial | Solo se veía el correo, y solo dentro del panel |
| Roles | No existía | Ninguna tabla decía qué rol tenía una cuenta ni permitía suspenderla |
| Copia de la base de datos | No existía | |

## 1.4 Deficiencias medidas en la base de datos v5
Se ejecutó el esquema anterior en PostgreSQL local. **La base aceptaba**:

- 2 aciertos de 10 con porcentaje 100, y puntaje global 500 con 0 aciertos.
- Cualquier JSON en `por_prueba`.
- Nombres con HTML o formados solo por números.
- El mismo envío dos veces y grupos repetidos.
- Que el docente eligiera el código del grupo.

Ya rechazaba: más aciertos que preguntas, transferir un grupo a otro docente y que un visitante leyera resultados.

## 1.5 Correcciones
| Deficiencia | Corrección | Dónde |
|---|---|---|
| Datos incoherentes aceptados | Restricciones de coherencia | `supabase/esquema.sql` |
| Envíos duplicados | Clave única por envío | `esquema.sql`, `utils/grupo.js` |
| Envíos masivos | Límite de 30 por minuto por estudiante y 300 por grupo | `enviar_resultado()` |
| Sin roles | Tabla `perfiles` con rol y estado | `esquema.sql`, `utils/permisos.js` |
| Panel cortado en 1000 resultados sin avisar | Lectura por páginas | `utils/docente.js` |
| Mensajes internos del servidor a la vista | Traducción por código, con mensaje genérico | `utils/validaciones.js` |
| Un resultado pendiente podía perderse o reintentarse sin fin | Cola que quita solo lo enviado o rechazado | `utils/grupo.js` |
| No se reintentaba al volver el internet, aunque el aviso lo prometía | Evento `online` | `App.jsx` |
| Fallos de guardado silenciosos | Aviso al usuario | `AvisoAlmacenamiento.jsx` |
| Importación parcial de un respaldo | Todo o nada | `utils/almacenamiento.js` |
| Identidad poco visible | Usuario y rol en la barra, en todas las páginas | `IdentidadUsuario.jsx` |
| Sin cierre por inactividad | 30 minutos | `utils/useSesion.js` |
| Estilos dispersos | Sistema de diseño | `Sistema.css`, `Boton`, `Campo`, `Aviso` |
| Sin copia de la base | Script con verificación y restauración | `scripts/respaldo-bd.js` |

Los riesgos que siguen abiertos están en [06_MATRIZ_RIESGOS.md](06_MATRIZ_RIESGOS.md).
