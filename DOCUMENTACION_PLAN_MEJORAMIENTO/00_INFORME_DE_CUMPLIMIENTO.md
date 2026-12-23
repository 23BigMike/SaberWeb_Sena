# Informe de cumplimiento

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

Fecha: 22 de diciembre de 2026.

## Matriz
"Verificado" significa probado en el código y en PostgreSQL local. La versión 6 se publicó el 22 de diciembre de 2026: base de datos migrada y aplicación en línea.

| Requerimiento | Actividades | Estado | Evidencia |
|---|---|---|---|
| 1. MER | Modelo, diccionario y correspondencia con el código | Verificado | [02](02_MODELO_ENTIDAD_RELACION.md), [modelo completo](02B_MODELO_RELACIONAL_COMPLETO.md), [diagrama](03_DIAGRAMA_MER/mer.png), `mer.test.js` |
| | Correspondencia con producción | Verificado | Columnas, restricciones, índices, políticas y permisos iguales a los del esquema: [resultado](evidencias/verificacion-produccion.json) |
| 2. Arquitectura | Documentos, diagramas, justificación y riesgos | Verificado | [04](04_ARQUITECTURA_SISTEMA.md), [05](05_PERSISTENCIA_INFORMACION.md), [06](06_MATRIZ_RIESGOS.md) |
| | Concurrencia y recuperación | Verificado | `esquema.test.js`, `grupo.test.js`, `respaldo-bd.test.js` |
| | Copia de producción | Verificado | El 23 de diciembre de 2026 se creó a mano, se verificó su huella y se comparó con la base: no faltaba ninguna fila |
| | Copia programada de producción | Verificado | Tarea diaria de Windows a las 12:00; se ejecutó una vez y la copia quedó completa |
| 3. UI | Sistema de diseño y revisión de pantallas | Verificado | [07](07_ESTANDARIZACION_UI.md), capturas |
| 4. Validaciones | Aplicación y base de datos | Verificado | [08](08_VALIDACIONES_Y_CONTROLES.md) |
| | Rigen en producción | Verificado | Las restricciones existen y están validadas: [resultado](evidencias/verificacion-produccion.json). El rechazo de datos inválidos se probó en local |
| 5. Usuarios y perfiles | Identificación, roles, permisos y sesión | Verificado | [09](09_AUTENTICACION_Y_PERMISOS.md), 10 pruebas de perfiles |
| | Perfiles en producción | Verificado | Visitante: comprobación automática. Docente: prueba manual del responsable con su cuenta, el 22 de diciembre de 2026 ([9.5](09_AUTENTICACION_Y_PERMISOS.md)) |

## Componentes
| Nuevos | Para qué |
|---|---|
| `Boton`, `Campo`, `Aviso` | Sistema de diseño |
| `IdentidadUsuario` | Usuario y rol en la barra |
| `AccesoDocente`, `MiCuenta` | Acceso, registro y datos de la cuenta |
| `AvisoAlmacenamiento` | Avisar si no se puede guardar |

**Corregidos:** `PanelDocente`, `UnirseGrupo`, `Navbar`, `Footer`, `Result`, `Progreso`, `RespaldoProgreso`, `BancoPreguntas`, `EstadoConexion`, `NotaPregunta`, `Quiz`, `QuestionCard`, `Logros` y `GraficaEvolucion`. En los demás cambió solo el botón o la tabla.

## Archivos
**Nuevos** (en `sena-simulacro/`)
- **scripts:** `respaldo-bd.js`, `respaldo-bd.test.js`
- **src/components:** `AccesoDocente.jsx`, `Aviso.jsx`, `AvisoAlmacenamiento.jsx`, `Boton.jsx`, `Campo.jsx`, `Identidad.test.jsx`, `IdentidadUsuario.jsx`, `MiCuenta.jsx`
- **src/styles:** `Identidad.css`, `Sistema.css`
- **src/utils:** `docente.js`, `permisos.js`, `persistencia.test.jsx`, `useFormulario.js`, `useSesion.js`, `validaciones.js`, `validaciones.test.js`
- **supabase/pruebas:** `baseDePrueba.js`, `esquema-v5.sql`, `esquema.test.js`, `mer.test.js`
- **supabase:** `verificacion.sql`

**Modificados** (69, sin contar la documentación)
- **raíz:** `.gitignore`, `package-lock.json`, `package.json`, `vite.config.js`
- **public:** `sw.js`
- **src:** `App.jsx`, `main.jsx`
- **src/components:** `AcercaDe.jsx`, `AvisoActualizacion.jsx`, `AyudaAtajos.jsx`, `BancoPreguntas.jsx`, `Bienvenida.jsx`, `Configurador.jsx`, `ErrorBoundary.jsx`, `Estadisticas.jsx`, `EstadoConexion.jsx`, `GraficaEvolucion.jsx`, `GuiaExamen.jsx`, `HabilidadesReforzar.jsx`, `Home.jsx`, `InstalarApp.jsx`, `Logros.jsx`, `Navbar.jsx`, `NotaPregunta.jsx`, `PanelDocente.jsx`, `PanelDocente.test.jsx`, `Progreso.jsx`, `QuestionCard.jsx`, `Quiz.jsx`, `RespaldoProgreso.jsx`, `Result.jsx`, `RetoDiario.jsx`, `UnirseGrupo.jsx`
- **src/data:** `autor.js`, `pruebas.js`
- **src/styles:** `Acerca.css`, `Banco.css`, `Configurador.css`, `Docente.css`, `Estadisticas.css`, `Footer.css`, `Global.css`, `Guia.css`, `HabilidadesReforzar.css`, `Home.css`, `InstalarApp.css`, `Logros.css`, `Navbar.css`, `Progreso.css`, `Quiz.css`, `Result.css`, `RetoDiario.css`, `index.css`, `questionCard.css`
- **src/test:** `setup.js`, `supabaseFalso.js`
- **src/utils:** `almacenamiento.js`, `enCurso.js`, `grupo.js`, `grupo.test.js`, `historial.js`, `marcadas.js`, `notas.js`, `preferencias.js`, `puntaje.js`, `respaldo.js`, `retoDiario.js`, `seguimiento.js`
- **supabase:** `esquema.sql`

## Migración
`supabase/esquema.sql`: tabla `perfiles`, columna `clave_envio`, 7 restricciones, 2 índices únicos, disparador de perfiles, permisos por columna y políticas que exigen cuenta activa. **Probada en local y ejecutada en producción el 22 de diciembre de 2026.**

## Pruebas
274 automáticas y 83 comprobaciones en Chrome (71 de la versión 6.0.0 y 12 de la recuperación de contraseña), todas superadas. Lo que no se pudo ejecutar está en [10.4](10_PLAN_DE_PRUEBAS.md).

## Pendientes
1. Exigir contraseñas de 8 caracteres en Supabase.
2. Guardar las copias de la base también fuera del equipo del responsable.
3. Configurar un servidor de correo propio (SMTP) en Supabase para que el registro y la recuperación lleguen a cualquier docente, y probar el correo real.
4. Probar en celulares reales, Firefox y Safari.

## Ejecutar
```bash
cd sena-simulacro
npm install
npm run dev
npm test
```

## Evidencias para la sustentación
Seguir la [guía](12_GUIA_DE_SUSTENTACION.md). Capturas y resultados en [`evidencias/`](evidencias/).
