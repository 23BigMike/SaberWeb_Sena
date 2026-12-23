# 8. Validaciones y controles

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

La app valida para avisar pronto (`utils/validaciones.js`, `utils/useFormulario.js`). PostgreSQL vuelve a validar: una solicitud directa a la API recibe el mismo control.

## 8.1 Formularios
| Formulario | Campo | Regla en la app | Regla en el servidor |
|---|---|---|---|
| Iniciar sesión | Correo | Obligatorio, formato | Supabase Auth |
| | Contraseña | Obligatoria | Supabase Auth |
| Crear cuenta | Nombre | 2 a 60, empieza por letra, sin símbolos | `perfiles_nombre_valido`; si no es válido se usa el correo |
| | Correo | Obligatorio, formato, máximo 254 | Supabase Auth; no permite repetirlo |
| | Contraseña | Mínimo 8, con letras y números | La misma regla, configurada en Supabase |
| | Confirmación | Igual a la contraseña | |
| Recuperar contraseña | Correo | Obligatorio, formato | Supabase Auth; responde igual si el correo no tiene cuenta |
| | Contraseña nueva | Mínimo 8, con letras y números; confirmación igual | Supabase Auth; exige el enlace del correo y que sea distinta |
| Crear grupo | Nombre | 1 a 60, sin `< >`, no repetido | `grupos_nombre_*`, `grupos_docente_nombre_idx` |
| Unirse a un grupo | Código | 4 a 12 letras o números | `grupo_por_codigo` |
| | Nombre | Igual que en crear cuenta | `resultados_estudiante_valido` |
| | Autorización | Obligatoria | No se registra en el servidor |
| Mi cuenta | Nombre | Igual que en crear cuenta | `perfiles_nombre_valido` |
| | Contraseñas | Actual correcta; nueva válida y distinta | Supabase Auth |
| Importar progreso | Archivo | `.json`, no vacío, máximo 2 MB, estructura válida | No sale del navegador |
| Nota personal | Texto | Máximo 500 | No sale del navegador |
| Banco de preguntas | Búsqueda | Máximo 100; opcional | No sale del navegador |

Al enviar un formulario se quitan los espacios sobrantes, se muestran todos los errores, el foco va al primero y el botón se bloquea hasta terminar.

## 8.2 Controles del servidor
| Control | Cómo |
|---|---|
| Tipos y rangos | Tipo de cada columna y restricciones CHECK |
| Coherencia | Porcentaje, sumas por prueba y puntaje global deben corresponder a los aciertos |
| Duplicados | `clave_envio`, nombre de grupo por docente y código |
| Inyección SQL | Parámetros tipados; no se construye SQL con texto del usuario |
| HTML en nombres | La base lo rechaza y React lo escapa |
| Fórmulas en el CSV | Se antepone un apóstrofo |
| Envíos masivos | 30 por minuto por estudiante y 300 por grupo (error 429) |

## 8.3 Mensajes
| Caso | Mensaje |
|---|---|
| Campo vacío o con solo espacios | Este campo es obligatorio. |
| Correo inválido | Ingresa un correo electrónico válido. |
| Registro repetido (23505) | Ya existe un registro con estos datos. / Ya tienes un grupo con ese nombre. |
| Datos rechazados (23514) | El formato de la información no es válido. |
| Sin permiso (42501) | No tienes permisos para realizar esta operación. |
| Error desconocido | Ocurrió un error. Inténtalo de nuevo. |

El mensaje original del servidor nunca se muestra.

## 8.4 Pruebas
| Tipo | Dónde |
|---|---|
| Válidos, vacíos, formato, rango y duplicados | `utils/validaciones.test.js`, `PanelDocente.test.jsx`, `Identidad.test.jsx` |
| Caracteres especiales e inyección | `validaciones.test.js`, `supabase/pruebas/esquema.test.js` |
| Solicitudes manipuladas y usuarios sin permiso | `esquema.test.js` |
| Archivos y datos locales alterados | `utils/persistencia.test.jsx` |
| Misma regla de nombre y mismo cálculo en app y base | `esquema.test.js` |

Capturas: [acceso](evidencias/01-acceso-campos-obligatorios.png), [grupo repetido](evidencias/02-grupo-repetido.png), [unirse](evidencias/03-estudiante-formulario-incompleto.png).
