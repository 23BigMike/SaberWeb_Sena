# 🎓 SaberWeb SENA — Simulacro Saber 11°

[![Revisión](https://github.com/23BigMike/SaberWeb_Sena/actions/workflows/revision.yml/badge.svg)](https://github.com/23BigMike/SaberWeb_Sena/actions/workflows/revision.yml)

**Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR
Tecnología en Análisis y Desarrollo de Software (ADSO) · ADSO 32 · Ficha 3186698 · SENA

Aplicación web para practicar las Pruebas Saber 11° (ICFES): **600 preguntas explicadas** en las 5 pruebas, simulacros configurables con temporizador, modo examen, puntaje estimado de 0 a 500, análisis por 18 habilidades, **estadísticas completas con meta de puntaje**, **repaso inteligente**, preguntas guardadas, banco de preguntas con buscador, logros y racha de práctica, respaldo del progreso, reporte imprimible, panel docente con grupos, tamaño de texto ajustable, modo oscuro y uso sin internet (PWA).

**Versión actual: 6.0.0** · [Historial de versiones](CHANGELOG.md)

### 🌐 Pruébala en línea: **https://saber-web-sena.vercel.app**

## Contenido del repositorio

| Carpeta / archivo | Qué es |
|---|---|
| [`sena-simulacro/`](sena-simulacro/) | La aplicación (React 19 + Vite 8). Instrucciones en su [README](sena-simulacro/README.md). |
| [`DOCUMENTACION_PLAN_MEJORAMIENTO/`](DOCUMENTACION_PLAN_MEJORAMIENTO/00_INFORME_DE_CUMPLIMIENTO.md) | Plan de mejoramiento SENA: auditoría, MER, arquitectura, riesgos, validaciones, permisos, pruebas y guía de sustentación. |
| [`docs/`](docs/) | Documentación del proyecto: requisitos, casos de uso, arquitectura, modelo de datos, manuales y plan de pruebas. |
| [`presentacion/`](presentacion/) | Presentación del proyecto (HTML y PDF). |
| [`.github/workflows/revision.yml`](.github/workflows/revision.yml) | Integración continua: ESLint, validación del banco de preguntas, pruebas automáticas y compilación. |
| [`CHANGELOG.md`](CHANGELOG.md) | Historial de versiones. |
| [`LICENSE`](LICENSE) | Derechos de autor. |
| `git-evidencia.txt` | Evidencia GA7-220501096-AA1-EV05 (Git y GitHub). |

## Documentación

| Documento | Contenido |
|---|---|
| [Requisitos](docs/01-requisitos.md) | Requisitos funcionales y no funcionales |
| [Casos de uso](docs/02-casos-de-uso.md) | Actores, diagrama y descripción de casos de uso |
| [Arquitectura](docs/03-arquitectura.md) | Componentes, flujo de datos y decisiones de diseño |
| [Modelo de datos](docs/04-modelo-de-datos.md) | Base de datos (Supabase) y datos del navegador |
| [Manual de usuario](docs/05-manual-de-usuario.md) | Guía para estudiantes y docentes |
| [Manual técnico](docs/06-manual-tecnico.md) | Instalación, configuración, despliegue y mantenimiento |
| [Plan de pruebas](docs/07-plan-de-pruebas.md) | Estrategia, casos de prueba y resultados |

## Ejecutar en tu equipo

```bash
cd sena-simulacro
npm install
npm run dev
```

Luego abre http://localhost:5173

## Publicación

La app se publica automáticamente en **Vercel** cada vez que se suben cambios a la rama `main`.

---

© 2026 **MIGUEL ANGEL NARVAEZ MONTUFAR**. Todos los derechos reservados.
