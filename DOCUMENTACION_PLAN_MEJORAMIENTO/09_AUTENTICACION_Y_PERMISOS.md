# 9. Autenticación y permisos

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

## 9.1 Identificación permanente
La barra superior muestra en todas las páginas, también durante el simulacro, el **nombre** y el **rol**. Al pulsarla aparecen el correo o el grupo y las opciones de la cuenta.

| Quién | Nombre | Rol | Opciones |
|---|---|---|---|
| Visitante | Invitado | Estudiante | Unirse a un grupo, soy docente |
| Estudiante con grupo | El que escribió | Estudiante | Ver mi grupo, soy docente |
| Docente | El de su perfil | Docente | Mis grupos, mi cuenta, cerrar sesión |

Durante el simulacro se ocultan los enlaces a otras páginas para no perder el avance; cerrar sesión sigue disponible.

## 9.2 Roles
| | Estudiante | Docente |
|---|---|---|
| Cuenta | No | Sí |
| Rol en PostgreSQL | `anon` | `authenticated` con perfil activo |
| Responsabilidad | Practicar y enviar sus resultados | Crear grupos y hacer seguimiento |
| Módulos | Todos menos el panel | Todos |
| Puede | Consultar un código, enviar un resultado | Ver, crear y borrar sus grupos; ver sus resultados; cambiar su nombre y contraseña |
| No puede | Leer ninguna tabla | Ver lo de otros, elegir el código, inventar resultados, cambiar su rol o reactivarse |

No se creó un rol de administrador porque el negocio no lo tiene. El responsable suspende una cuenta desde el SQL Editor; el acceso se pierde en la siguiente consulta:
```sql
update public.perfiles set activo = false where id = 'UUID-DE-LA-CUENTA';
```

## 9.3 Autorización en el servidor
1. **Permisos por columna:** el docente solo inserta o cambia `nombre`.
2. **RLS:** las 8 políticas filtran por `auth.uid()`; las de grupos y resultados exigen además cuenta activa.
3. **Funciones:** el estudiante solo ejecuta `grupo_por_codigo` y `enviar_resultado`.

`utils/permisos.js` decide qué se muestra. Aunque alguien lo altere en su navegador, la base responde 42501 o cero filas.

## 9.4 Seguridad de la sesión
| Tema | Implementación |
|---|---|
| Contraseñas | Las cifra Supabase Auth (bcrypt); el proyecto no las guarda |
| Token | JWT que vence y se renueva solo; la firma impide cambiar de usuario |
| Inactividad | Cierre a los 30 minutos, compartido entre pestañas y válido aunque se cierre el navegador |
| Cerrar sesión | En todos los equipos; sin internet, solo en el actual |
| Rutas | `?pagina=docente` sin sesión muestra el acceso |
| Cambio de contraseña | Pide la actual |
| Contraseña olvidada | Enlace de un solo uso al correo; no revela si la cuenta existe y al guardar cierra las demás sesiones |

El cierre por inactividad lo aplica la app, no el servidor. La recuperación depende de que Supabase entregue el correo (riesgo R4).

Recuperación: `AccesoDocente.jsx` pide el enlace, `utils/enlaceCorreo.js` lo reconoce y `NuevaClave.jsx` guarda la contraseña. Capturas: [pedir el enlace](evidencias/15-recuperar-contrasena.png), [contraseña nueva](evidencias/16-nueva-contrasena.png).

## 9.5 Pruebas de perfiles
| # | Prueba | Resultado | Evidencia |
|---|---|---|---|
| 1 | Inicio de sesión correcto | Superada | `PanelDocente.test.jsx`, [recorrido](evidencias/recorrido-navegador.txt) |
| 2 | Identificación del usuario | Superada | [Captura](evidencias/06-identidad-y-rol-en-el-banco.png), `Identidad.test.jsx` |
| 3 | Identificación del rol | Superada | Igual que la anterior |
| 4 | Navegación entre módulos | Superada | `Identidad.test.jsx` |
| 5 | Acceso permitido | Superada | [Captura](evidencias/05-panel-docente-resultado-recuperado.png) |
| 6 | Acceso denegado | Superada | [Cuenta suspendida](evidencias/08-cuenta-suspendida.png) |
| 7 | Restricción de operaciones | Superada | `esquema.test.js` |
| 8 | Cierre de sesión | Superada | `Identidad.test.jsx`, recorrido |
| 9 | Ruta protegida sin autenticación | Superada | `Identidad.test.jsx`, recorrido |
| 10 | Operaciones no autorizadas desde el backend | Superada | `esquema.test.js` |

Estas pruebas usan PostgreSQL local con el esquema real y un Supabase Auth simulado. En producción, el 22 de diciembre de 2026, se comprobó el visitante de forma automática y el responsable probó a mano su cuenta de docente: entrar, ver su nombre, rol y grupos, cambiar el nombre y cerrar sesión. El 23 de diciembre de 2026 probó a mano una segunda cuenta de docente: la cuenta sin grupos salió vacía y no mostró el grupo creado en la otra. La cuenta suspendida y los intentos directos de leer o modificar datos de otro docente por la API solo se probaron en local.
