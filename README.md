# 🎓 SaberWeb SENA — Simulacro Saber 11°

[![Revisión](https://github.com/23BigMike/SaberWeb_Sena/actions/workflows/revision.yml/badge.svg)](https://github.com/23BigMike/SaberWeb_Sena/actions/workflows/revision.yml)

Aplicación web para practicar las Pruebas Saber 11° (ICFES): 200 preguntas explicadas, simulacros configurables con temporizador, puntaje estimado de 0 a 500, repaso de errores, historial de progreso, modo oscuro y uso sin internet.

### 🌐 Pruébala en línea: **https://saber-web-sena.vercel.app**

## Contenido del repositorio

| Carpeta / archivo | Qué es |
|---|---|
| [`sena-simulacro/`](sena-simulacro/) | La aplicación (React 19 + Vite). Instrucciones en su [README](sena-simulacro/README.md). |
| [`.github/workflows/revision.yml`](.github/workflows/revision.yml) | Revisión automática en cada cambio: ESLint, validación del banco de preguntas, pruebas automáticas y compilación. |
| `git-evidencia.txt` | Evidencia GA7-220501096-AA1-EV05 (Git y GitHub). |

## Ejecutar en tu equipo

```bash
cd sena-simulacro
npm install
npm run dev
```

Luego abre http://localhost:5173

## Publicación

La app se publica automáticamente en **Vercel** cada vez que se suben cambios a la rama `main`.
