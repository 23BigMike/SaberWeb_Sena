# 4. Arquitectura del sistema

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.0.0

![Arquitectura](diagramas/arquitectura.png)

Fuentes editables en [`diagramas/`](diagramas/).

## 4.1 Componentes
La aplicación no tiene un servidor propio. El backend es Supabase, y las reglas del servidor están en `supabase/esquema.sql`.

| Concepto | En este proyecto | Responsabilidad |
|---|---|---|
| Frontend | `src/components/` | Vistas y formularios |
| Sistema de diseño | `Boton`, `Campo`, `Aviso`, `styles/Sistema.css`, `styles/Global.css` | Apariencia y estados comunes |
| Lógica | `src/utils/` | Selección, puntaje, historial, grupos |
| Servicios | `docente.js`, `grupo.js` | Consultas a Supabase, separadas de las vistas |
| Autenticación | Supabase Auth y `useSesion.js` | Cuentas, token y vencimiento |
| Autorización | Permisos y RLS en `esquema.sql`; `permisos.js` solo decide qué mostrar | Quién puede hacer qué |
| Controladores | Funciones `grupo_por_codigo` y `enviar_resultado` | Operaciones del estudiante sin cuenta |
| Middleware | API REST de Supabase | Valida el token y asigna el rol de PostgreSQL |
| Modelos | Tablas y restricciones | Estructura e integridad |
| Archivos | Banco de preguntas en `src/data/` | Contenido que viaja con la app |
| Administración | Supabase (SQL Editor) | Suspender cuentas; no hay módulo de administrador |
| Integraciones | Vercel, GitHub Actions, Google Fonts | Publicación, revisión y tipografía |

## 4.2 Flujo de la información
![Flujo](diagramas/flujo-informacion.png)

## 4.3 Decisiones
| Decisión | Motivo | Costo aceptado |
|---|---|---|
| Sin servidor propio | Menos piezas que mantener; PostgreSQL ya valida y autoriza | Parte de la lógica se escribe en SQL |
| Reglas repetidas en la app y en la base | La app avisa rápido; la base es la que garantiza | Dos lugares; una prueba verifica que coincidan |
| Estudiante sin cuenta | Menos barreras y menos datos personales | Su nombre no se puede comprobar |
| Supabase se descarga solo si se necesita | Los estudiantes sin grupo no cargan 219 kB | |
| Compatibilidad con la base v5 | Se puede publicar la app antes o después de migrar | Código de transición en `docente.js` y `grupo.js` |
