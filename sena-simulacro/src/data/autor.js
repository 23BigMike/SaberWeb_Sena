// autor.js — Datos del autor y del proyecto.
// Todos los créditos de la aplicación (pie de página, "Acerca del proyecto",
// respaldos y reportes) se toman de aquí para que sean siempre los mismos.

export const AUTOR = {
  nombre: 'MIGUEL ANGEL NARVAEZ MONTUFAR',
  rol: 'Autor, análisis, diseño y desarrollo',
  programa: 'Tecnología en Análisis y Desarrollo de Software (ADSO)',
  grupo: 'ADSO 32',
  ficha: '3186698',
  institucion: 'SENA — Servicio Nacional de Aprendizaje',
}

export const PROYECTO = {
  nombre: 'SaberWeb SENA',
  descripcion: 'Simulacro interactivo para la preparación de las Pruebas Saber 11° (ICFES)',
  version: '6.1.0',
  anio: 2026,
  url: 'https://saber-web-sena.vercel.app',
  repositorio: 'https://github.com/23BigMike/SaberWeb_Sena',
}

export const CREDITO = `© ${PROYECTO.anio} ${AUTOR.nombre}. Todos los derechos reservados.`
