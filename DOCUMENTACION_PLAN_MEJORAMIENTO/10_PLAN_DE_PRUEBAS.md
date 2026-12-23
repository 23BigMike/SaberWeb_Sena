# 10. Plan de pruebas

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

## 10.1 Entorno
| Nivel | Herramienta | Alcance |
|---|---|---|
| Estático | ESLint, `npm run validar`, `npm audit` | Código, 600 preguntas, dependencias |
| Unidad e interfaz | Vitest, Testing Library, jsdom | `src/`, con Supabase simulado |
| Base de datos | Vitest y PGlite (PostgreSQL dentro de Node) | `supabase/esquema.sql`: permisos, RLS, restricciones y migración |
| Navegador | Google Chrome | Aplicación compilada con sus cabeceras de seguridad |

El proyecto usa JavaScript, así que no hay verificación de tipos.

## 10.2 Resultados del 22 de diciembre de 2026
| Comprobación | Antes (5.0.0) | Después (6.0.0) |
|---|---|---|
| `npm run lint` | Sin errores | Sin errores |
| `npm run validar` | 600 válidas | 600 válidas |
| `npm test` | 173 superadas, 22 archivos | **262 superadas, 28 archivos** (218 de la app, 44 de base de datos y respaldo) |
| `npm run build` | Compila | Compila |
| `npm audit` | 0 vulnerabilidades | 0 vulnerabilidades |
| Cobertura | Líneas 84 % (según docs/07) | Líneas 87 %, instrucciones 86 %, funciones 84 %, ramas 81 % |
| Recorrido en Chrome | No existía | **71 comprobaciones superadas**, 0 errores en consola |
| axe-core (WCAG 2.1 A y AA) | No existía | 0 incumplimientos al final |

En la versión 6.1.0 son **274 pruebas en 29 archivos**, todas superadas.

No se eliminó ninguna prueba. Se adaptaron las de `PanelDocente.test.jsx` porque el registro ahora pide nombre y confirmación, y el panel recibe la sesión desde `App`.

## 10.3 Casos
| ID | Caso | Resultado esperado | Estado | Evidencia |
|---|---|---|---|---|
| PM-01 | MER contra base de datos | Mismas tablas, columnas, tipos y claves | Superado | `mer.test.js` |
| PM-02 | Actualizar de v5 a v6, dos veces | Conserva los datos y crea perfiles | Superado | `esquema.test.js` |
| PM-03 | Grupos repetidos anteriores a la migración | No falla ni los cambia | Superado | `esquema.test.js` |
| PM-04 | Mismo envío dos veces | Se guarda una vez | Superado | `esquema.test.js` |
| PM-05 | Dos reintentos simultáneos | Un solo envío | Superado | `grupo.test.js` |
| PM-06 | Navegador sin espacio al importar | No cambia nada y avisa | Superado | `persistencia.test.jsx` |
| PM-07 | Copiar, borrar y restaurar la base | Filas idénticas | Superado | `respaldo-bd.test.js` |
| PM-08 | Copia alterada | Se rechaza | Superado | `respaldo-bd.test.js` |
| PM-09 | Formularios vacíos o inválidos | Mensaje en cada campo, sin envío | Superado | `PanelDocente.test.jsx`, [captura](evidencias/01-acceso-campos-obligatorios.png) |
| PM-10 | Grupo repetido | Mensaje claro | Superado | [Captura](evidencias/02-grupo-repetido.png) |
| PM-11 | Inyección SQL en el nombre | Se rechaza o se guarda como texto; las tablas siguen | Superado | `esquema.test.js` |
| PM-12 | Puntaje manipulado | Rechazado (23514) | Superado | `esquema.test.js` |
| PM-13 | Envíos masivos | Error 429 | Superado | `esquema.test.js` |
| PM-14 | Error interno del servidor | Mensaje genérico | Superado | `PanelDocente.test.jsx` |
| PM-15 | Inicio de sesión correcto e incorrecto | Entra / mensaje | Superado | `PanelDocente.test.jsx`, recorrido |
| PM-16 | Identidad y rol en todas las páginas | Siempre visibles | Superado | `Identidad.test.jsx`, [captura](evidencias/06-identidad-y-rol-en-el-banco.png) |
| PM-17 | Docente lee o borra lo de otro | Cero filas | Superado | `esquema.test.js` |
| PM-18 | Visitante lee tablas | 42501 | Superado | `esquema.test.js`; también en producción (v5 y v6) |
| PM-19 | Docente cambia su rol o se reactiva | 42501 | Superado | `esquema.test.js` |
| PM-20 | Cuenta suspendida | Sin acceso | Superado | [Captura](evidencias/08-cuenta-suspendida.png) |
| PM-21 | 31 minutos sin actividad | Cierra la sesión y avisa | Superado | `PanelDocente.test.jsx` |
| PM-22 | Envío y consulta de punta a punta | El docente ve el resultado | Superado | [Envío](evidencias/04-resultado-enviado.png), [panel](evidencias/05-panel-docente-resultado-recuperado.png) |
| PM-23 | 6 páginas, 3 anchos, 3 temas | Sin desbordes | Superado | [Recorrido](evidencias/recorrido-navegador.txt) |
| PM-24 | Recuperar la contraseña con el enlace del correo | Pide la nueva, la guarda y cierra las otras sesiones | Superado con el correo simulado | `RecuperarClave.test.jsx`, [captura](evidencias/16-nueva-contrasena.png) |
| PM-25 | Enlace vencido o ya usado | Lo explica y permite pedir otro | Superado | `RecuperarClave.test.jsx` |

## 10.4 No ejecutado
| Prueba | Motivo |
|---|---|
| Cuenta suspendida y acceso directo por la API a datos de otro docente, en producción | Se probaron en local. En producción, el responsable probó a mano dos cuentas de docente: la que no tiene grupos no vio el de la otra |
| Correos de confirmación y recuperación, y Supabase Auth real | Se simularon para no crear cuentas en producción |
| Restauración con `--aplicar` en producción | Solo se probó en local, para no escribir en la base real. La copia de producción sí se creó y se verificó |
| Firefox, Safari y celulares físicos | No disponibles |
| Lector de pantalla con personas | No disponible |

## 10.5 Observaciones
- En una ejecución falló "el botón atrás del navegador" (`Version4.test.jsx`) con el equipo saturado por otros procesos. Repetida sola pasó 5 de 5 veces. La espera de las pruebas pasó de 1 a 4 segundos.
- El recorrido en Chrome se hizo con un guion temporal que no forma parte del repositorio. Se conservan su resultado y sus capturas.
