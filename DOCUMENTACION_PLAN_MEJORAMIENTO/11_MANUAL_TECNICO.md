# 11. Manual técnico

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

Complementa [docs/06-manual-tecnico.md](../docs/06-manual-tecnico.md).

## 11.1 Instalar y ejecutar
Requiere Node.js LTS y Git.
```bash
git clone https://github.com/23BigMike/SaberWeb_Sena.git
cd SaberWeb_Sena/sena-simulacro
npm install
npm run dev        # http://localhost:5173
```

## 11.2 Configurar Supabase
1. Crear `sena-simulacro/.env.local`:
   ```
   VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
2. Ejecutar `supabase/esquema.sql` en **SQL Editor**.
3. En **Authentication → URL Configuration**, poner la dirección publicada en *Site URL* y agregar en *Redirect URLs* `https://TU-APP.vercel.app/**` y `http://localhost:5173/**`. Los enlaces del correo solo vuelven a esas direcciones.
4. En **Authentication → Providers → Email**, exigir 8 caracteres con letras y números.
5. Para uso real, configurar un servidor de correo propio (SMTP) en la configuración de correos de **Authentication**. El incluido solo escribe a los miembros del equipo del proyecto y envía 2 mensajes por hora ([documentación](https://supabase.com/docs/guides/auth/auth-smtp)).

Sin estas variables la app funciona, pero sin panel docente ni grupos.

## 11.3 Actualizar producción de la versión 5 a la 6
| Paso | Acción |
|---|---|
| 1 | Hacer una copia: *Database → Backups* o `pg_dump`. `npm run respaldo:bd` solo sirve después de migrar, porque lee `perfiles` |
| 2 | Ejecutar `supabase/esquema.sql` completo en SQL Editor |
| 3 | Leer los avisos: si hay filas antiguas que no cumplen, se conservan sin cambios |
| 4 | Ejecutar `supabase/verificacion.sql` y comparar con el [diccionario](02_MODELO_ENTIDAD_RELACION.md) |
| 5 | Publicar la app |

**Impacto:** agrega una tabla, una columna, restricciones y políticas; reemplaza la función `enviar_resultado` por una compatible. No borra ni cambia filas. Es una sola transacción y se puede repetir. La app 6 funciona con la base 5, y la app 5 con la base 6, mientras se completa el cambio.

## 11.4 Comandos
| Comando | Uso |
|---|---|
| `npm run dev` / `build` / `preview` | Desarrollar, compilar y ver lo compilado |
| `npm run lint` | Revisar el código |
| `npm run validar` | Revisar las preguntas |
| `npm test` | Todas las pruebas |
| `npm test -- --project backend` | Solo base de datos y respaldo |
| `npm run cobertura` | Informe de cobertura |
| `npm run respaldo:bd` | Copia de la base ([detalles](05_PERSISTENCIA_INFORMACION.md)) |

## 11.5 Mantenimiento
| Tarea | Dónde |
|---|---|
| Cambiar una regla de validación | `utils/validaciones.js` **y** `esquema.sql` |
| Cambiar una tabla | `esquema.sql`, `mer.mmd` y el diccionario; `npm test` avisa si no coinciden |
| Cambiar un color o tamaño | `styles/Global.css` |
| Botón, campo o aviso nuevo | Usar `Boton`, `Campo` y `Aviso` |
| Exportar un diagrama | Abrir el `.mmd` en https://mermaid.live y descargar SVG o PNG |
| Suspender una cuenta | `update public.perfiles set activo = false where id = '...'` |
| Publicar una versión | `data/autor.js`, `package.json`, `public/sw.js` y `CHANGELOG.md` |

## 11.6 Problemas frecuentes
| Síntoma | Causa y solución |
|---|---|
| No aparece el panel docente | Faltan las variables de Supabase |
| "Tu cuenta no tiene un perfil asignado" | Volver a ejecutar `esquema.sql`: crea los perfiles que falten |
| El script avisa de grupos repetidos | Cambiar el nombre de uno y ejecutarlo de nuevo |
| "Faltan SUPABASE_URL…" | Crear `.env.respaldo.local` |
