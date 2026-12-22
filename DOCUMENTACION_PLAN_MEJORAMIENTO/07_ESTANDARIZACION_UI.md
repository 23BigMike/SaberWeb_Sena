# 7. Estandarización de la interfaz

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

## 7.1 Situación inicial
Más de 20 estilos de botón, 2 de tabla, varios de alerta y colores escritos directamente en cada archivo.

## 7.2 Sistema de diseño
Variables en `styles/Global.css`; componentes en `styles/Sistema.css`. Se conserva la identidad: azul, naranja y las mismas tipografías.

| Grupo | Variables |
|---|---|
| Primario y secundario | `--primary` y `--primary-light` (azul), `--accent` y `--accent-2` (naranja) |
| Fondo y texto | `--bg-main`, `--bg-card`, `--bg-light`, `--text-main`, `--text-muted`, `--titulo` |
| Éxito, advertencia, error e información | `--exito-*`, `--advertencia-*`, `--error-*`, `--info-*`: fondo, borde y texto |
| Tipografía | Títulos `--font-display`; tamaños `--texto-xs` (.76), `-s` (.82), `-m` (.9) y `-l` (1.02 rem) |
| Espaciado | `--esp-1` a `--esp-5` (.25 a 1.5 rem) |
| Bordes | `--radius-control`, `--radius-pill`, `--radius-sm` a `--radius-xl` |

Cada variable tiene su valor para tema claro, oscuro y alto contraste.

| Componente | Variantes y comportamiento |
|---|---|
| `Boton` | Primario, acento, secundario, peligro, peligro suave, texto y claro; tres tamaños; estado de carga que lo bloquea |
| `Campo` | Texto, contraseña, selector o área; etiqueta, ayuda, error y relación con lectores de pantalla |
| `Aviso` | Error, éxito, advertencia e información |
| `.tabla`, `.casilla`, `.cargando` | Tablas, casillas e indicador de carga únicos |

Los controles especializados (opciones de respuesta, filtros por prueba, pestañas y enlaces de la barra) conservan su forma propia, con las mismas variables.

## 7.3 Estados
| Estado | Comportamiento |
|---|---|
| Hover y active | Cambio de brillo o fondo |
| Focus | Contorno naranja de 3 px en todos los controles |
| Disabled | Atenuado y sin interacción |
| Loading | Indicador giratorio y botón bloqueado; evita el doble envío |
| Error | Borde y fondo rojos, mensaje bajo el campo y foco en el primero con error |

## 7.4 Verificación
En Chrome se abrieron las 6 páginas (inicio, estadísticas, banco, guía, acerca y acceso docente) en 1280, 768 y 375 px, con tema claro, oscuro y alto contraste: **54 combinaciones sin desbordes ni errores en consola**.

Accesibilidad con axe-core (reglas WCAG 2.1 A y AA) a 1280 y 375 px, más el simulacro, los resultados y el panel: **0 incumplimientos** al final. Se desactivó la regla experimental `label-content-name-mismatch`, que daba falsos positivos con iconos. axe no detecta todos los problemas; falta una revisión con personas y lector de pantalla.

| Problema encontrado en la verificación | Corrección |
|---|---|
| La barra se desbordaba 90 px en tablet | Los enlaces muestran solo el icono hasta 960 px |
| Texto blanco sobre los colores de las pruebas (contraste 2.9 a 4.3) | Mismos tonos, más oscuros |
| Números verdes, azules y naranjas poco legibles | Colores de texto por tema |
| Descripción de logros bloqueados | Se atenúa solo el icono |
| Etiquetas ARIA en elementos que no las admiten | `role="img"` |

Capturas: [escritorio](evidencias/10-inicio-escritorio.png), [tablet](evidencias/11-inicio-tablet.png), [celular](evidencias/12-inicio-celular.png), [oscuro](evidencias/13-estadisticas-oscuro.png), [alto contraste](evidencias/14-alto-contraste.png).
