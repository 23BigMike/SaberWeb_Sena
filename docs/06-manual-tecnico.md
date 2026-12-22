# 6. Manual técnico

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · **Versión:** 6.1.0

## 6.1 Requisitos del entorno

| Herramienta | Versión |
|---|---|
| Node.js | LTS actual (20 o superior) |
| npm | Incluido con Node.js |
| Git | Cualquier versión reciente |
| Navegador | Chrome, Edge, Firefox o Safari actuales |
| Supabase | Opcional, solo para el panel docente |

## 6.2 Instalación

```bash
git clone https://github.com/23BigMike/SaberWeb_Sena.git
cd SaberWeb_Sena/sena-simulacro
npm install
npm run dev        # http://localhost:5173
```

## 6.3 Comandos

| Comando | Uso |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Compila para producción en `dist/` |
| `npm run preview` | Sirve la versión compilada |
| `npm run lint` | Revisión estática con ESLint |
| `npm run validar` | Valida las 600 preguntas del banco |
| `npm test` | 274 pruebas automáticas con Vitest (app y base de datos) |
| `npm run cobertura` | Pruebas con informe de cobertura (`coverage/index.html`) |
| `npm run respaldo:bd` | Copia de la base de datos ([detalles](../DOCUMENTACION_PLAN_MEJORAMIENTO/05_PERSISTENCIA_INFORMACION.md)) |

## 6.4 Estructura

```
SaberWeb_Sena/
├── .github/workflows/revision.yml   Integración continua
├── docs/                            Documentación
├── presentacion/                    Presentación del proyecto
└── sena-simulacro/
    ├── public/                      manifest, service worker, iconos, imagen para compartir
    ├── scripts/validar-preguntas.js Validador del banco
    ├── supabase/esquema.sql         Base de datos del panel docente
    └── src/
        ├── components/              Pantallas y componentes React
        ├── data/                    Banco, habilidades, pruebas, autor
        ├── utils/                   Lógica de negocio
        ├── styles/                  CSS por componente (Global.css: tema)
        └── test/                    Configuración y datos de prueba
```

## 6.5 Configuración del panel docente (Supabase)

1. Crear un proyecto en Supabase.
2. En **SQL Editor** ejecutar `sena-simulacro/supabase/esquema.sql` (tablas, funciones y políticas RLS). Para actualizar una base de la versión 5 se ejecuta el mismo archivo: ver [11.3](../DOCUMENTACION_PLAN_MEJORAMIENTO/11_MANUAL_TECNICO.md).
3. En **Authentication → URL Configuration**: *Site URL* con la dirección publicada; en *Redirect URLs* `https://TU-APP.vercel.app/**` y `http://localhost:5173/**`. Sin esto no funcionan los enlaces de confirmar la cuenta y recuperar la contraseña.
4. Crear `sena-simulacro/.env.local` (no se sube al repositorio):
   ```
   VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
   Usar siempre la llave **publishable**, nunca la secreta.
5. Sin estas variables la app funciona igual, pero oculta el panel docente y la opción de unirse a un grupo.

## 6.6 Despliegue

- **Vercel** publica automáticamente cada cambio en `main`. Configuración: directorio raíz `sena-simulacro`, comando `npm run build`, salida `dist`. Las variables de Supabase se agregan en *Settings → Environment Variables*.
- **GitHub Actions** (`revision.yml`) ejecuta en cada *push* y *pull request*: `npm ci`, lint, validación del banco, pruebas y compilación. Si algo falla, el cambio queda marcado en rojo.

## 6.7 Mantenimiento

### Agregar preguntas
1. Agregar la pregunta en `src/data/banco/<prueba>.js` con un `id` único.
2. Asignarla a una habilidad en `src/data/habilidades.js` (o usar el campo `habilidad` en los archivos de repaso).
3. Ejecutar `npm run validar` y `npm test`.

### Cambiar los datos del autor o la versión
Editar `src/data/autor.js`. El pie de página, "Acerca del proyecto", los respaldos y el reporte impreso toman los datos de ahí.

### Publicar una versión nueva de la caché sin internet
Cambiar `VERSION` en `public/sw.js` (por ejemplo `saber11-v6`) para que los usuarios reciban los archivos nuevos.

### Guardar un dato nuevo en el navegador
Usar `leer(clave, porDefecto, validar)` y `escribir(clave, valor)` de `src/utils/almacenamiento.js`, nunca `localStorage` directamente. Para que una pantalla se actualice sola cuando el dato cambie, leerlo con el hook `useDatos(funcionQueLee, [CLAVE])`.

### División de la compilación
`vite.config.js` separa el banco de preguntas (`src/data`, en partes de máximo 300 kB) y React en archivos propios mediante `build.rolldownOptions.output.codeSplitting`.

### Agregar un logro
Agregar un objeto en `LOGROS` (`src/utils/logros.js`) con `clave`, `icono`, `titulo`, `desc`, `meta` y la función `avance(historial)`.

## 6.8 Seguridad

- Llave pública de Supabase en el cliente; los permisos los controla la base de datos con RLS.
- El estudiante anónimo solo puede ejecutar `grupo_por_codigo` y `enviar_resultado`.
- Restricciones `check` en todas las columnas para rechazar datos inválidos.
- `.env.local` está en `.gitignore`.
- Los respaldos importados se validan campo por campo antes de guardarse.
- `vercel.json` envía cabeceras de seguridad: CSP (scripts solo del propio sitio más la huella SHA-256 del script de tema de `index.html`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` y HSTS. `npm run preview` usa las mismas cabeceras para probarlas en local.
- Si se modifica el script en línea de `index.html`, la prueba `src/seguridad.test.js` falla y muestra que hay que actualizar la huella en `vercel.json`.
