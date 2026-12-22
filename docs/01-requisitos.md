# 1. Especificación de requisitos

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · **Versión:** 6.1.0

## 1.1 Problema

Muchos estudiantes de grado 11 llegan a las Pruebas Saber 11° sin haber practicado con el formato del examen. Las opciones de práctica disponibles suelen ser pagas, no explican por qué una respuesta es correcta y no le dicen al estudiante en qué habilidades necesita mejorar. Los docentes tampoco tienen una forma sencilla de ver el avance de sus grupos.

## 1.2 Objetivo general

Desarrollar una aplicación web gratuita, accesible desde el computador y el celular, que permita practicar las cinco pruebas del examen Saber 11° con preguntas explicadas, estime el puntaje y muestre las habilidades que se deben reforzar, con un panel para que los docentes sigan a sus grupos.

## 1.3 Objetivos específicos

1. Construir un banco de 600 preguntas (120 por prueba) con dificultad, explicación por opción y habilidad evaluada.
2. Implementar simulacros configurables con temporizador, modo estudio y modo examen.
3. Calcular el puntaje por prueba (0–100) y el global estimado (0–500) con la ponderación del ICFES.
4. Identificar las habilidades más débiles del estudiante y permitirle practicarlas.
5. Guardar el progreso en el navegador sin necesidad de cuenta, con respaldo e importación.
6. Ofrecer un panel docente con grupos, resultados y exportación a Excel.
7. Permitir instalar la aplicación en el celular y usarla sin internet.

## 1.4 Alcance

**Incluye:** las cinco pruebas (Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales e Inglés), práctica individual, historial local, logros, banco de preguntas consultable, panel docente opcional y PWA.
**No incluye:** el puntaje oficial del ICFES (la aplicación estima), pagos, ni cuentas para estudiantes.

## 1.5 Requisitos funcionales

| Código | Requisito | Prioridad |
|---|---|---|
| RF-01 | El sistema debe presentar un simulacro estándar de 10 preguntas, 2 de cada prueba, elegidas al azar. | Alta |
| RF-02 | El estudiante debe poder elegir pruebas, dificultad (Baja, Media, Alta o Todas), cantidad (10, 20, 30 o 50), tiempo y modo. | Alta |
| RF-03 | Cada pregunta debe tener un temporizador de 60 s que se detiene al responder (si el tiempo está activo). | Alta |
| RF-04 | Las opciones deben mostrarse en orden aleatorio en cada intento. | Media |
| RF-05 | En modo estudio, el sistema debe mostrar la respuesta correcta y la explicación inmediatamente. | Alta |
| RF-06 | En modo examen, el sistema debe ocultar las respuestas hasta el final y permitir cambiar la opción antes de continuar. | Alta |
| RF-07 | El sistema debe calcular porcentaje, puntaje por prueba y puntaje global estimado de 0 a 500. | Alta |
| RF-08 | El sistema debe mostrar la revisión de cada pregunta con la explicación de la opción elegida. | Alta |
| RF-09 | El estudiante debe poder repasar solo las preguntas que falló. | Media |
| RF-10 | El sistema debe mostrar las habilidades con más errores, con consejo y botón para practicarlas. | Alta |
| RF-11 | El sistema debe guardar el historial de simulacros en el navegador (máximo 50). | Alta |
| RF-12 | El sistema debe permitir pausar un simulacro y continuarlo después. | Media |
| RF-13 | El sistema debe calcular la racha de días de práctica y 12 logros con su avance. | Media |
| RF-14 | El estudiante debe poder descargar su progreso en un archivo y volver a importarlo. | Media |
| RF-15 | El sistema debe permitir imprimir o guardar como PDF el reporte de resultados. | Media |
| RF-16 | El sistema debe ofrecer un banco de preguntas con búsqueda por texto y filtros por prueba, dificultad, habilidad y recursos. | Alta |
| RF-17 | El docente debe poder registrarse, iniciar sesión, crear grupos con código y compartirlos. | Alta |
| RF-18 | El estudiante debe poder unirse a un grupo con el código y su nombre, aceptando el tratamiento de datos. | Alta |
| RF-19 | Los resultados de los simulacros deben enviarse al grupo; si no hay internet, enviarse después. | Alta |
| RF-20 | El docente debe ver los resultados, las habilidades del grupo y descargarlos para Excel. | Alta |
| RF-21 | El sistema debe mostrar los créditos del autor y la información del proyecto. | Baja |
| RF-22 | El sistema debe permitir activar el modo oscuro y recordar la preferencia. | Baja |
| RF-23 | El sistema debe registrar, por cada pregunta, las veces vista, aciertos, fallos y el resultado de la última vez. | Alta |
| RF-24 | El sistema debe ofrecer un repaso inteligente que priorice las preguntas falladas y las nunca vistas. | Alta |
| RF-25 | El estudiante debe poder guardar preguntas (⭐) desde el simulacro, la revisión y el banco, y practicarlas juntas. | Media |
| RF-26 | El sistema debe mostrar una página de estadísticas con evolución, aciertos por prueba, dificultad y habilidad, tiempo por pregunta y cobertura del banco. | Alta |
| RF-27 | El estudiante debe poder fijar una meta de puntaje global y ver cuánto le falta. | Media |
| RF-28 | El banco debe filtrar por estado: guardadas, falladas, nunca vistas y acertadas. | Media |
| RF-29 | El estudiante debe poder cambiar el tamaño del texto (normal, grande, muy grande). | Media |
| RF-30 | El sistema debe medir el tiempo que tarda el estudiante en cada pregunta. | Media |
| RF-31 | El sistema debe ofrecer un simulacro completo de 50 preguntas en modo examen con un reloj general de 50 minutos. | Alta |
| RF-32 | El sistema debe proponer un reto diario de 5 preguntas (una por prueba), igual para todos ese día, y llevar su racha. | Media |
| RF-33 | El estudiante debe poder escribir notas personales en las preguntas y filtrar el banco por "Con nota". | Media |
| RF-34 | El sistema debe poder leer en voz alta la pregunta y sus opciones. | Media |
| RF-35 | El estudiante debe poder activar el alto contraste desde un panel de ajustes. | Media |
| RF-36 | El sistema debe incluir una guía del examen Saber 11° (estructura, puntaje, consejos y lista del día del examen). | Media |
| RF-37 | El estudiante debe poder compartir su resultado o copiarlo al portapapeles. | Baja |
| RF-38 | El sistema debe mostrar una bienvenida en la primera visita y una ayuda de atajos con la tecla "?". | Baja |
| RF-39 | El estudiante debe poder imprimir o guardar como PDF sus estadísticas. | Baja |
| RF-40 | El sistema debe mostrar siempre el nombre y el rol de quien lo usa, con acceso a su cuenta y a cerrar sesión. | Alta |
| RF-41 | El docente debe poder cambiar su nombre y su contraseña. | Media |
| RF-41.1 | El docente debe poder recuperar su contraseña con un enlace enviado a su correo. | Media |
| RF-42 | El sistema debe impedir el acceso a grupos y resultados a una cuenta suspendida. | Alta |

## 1.6 Requisitos no funcionales

| Código | Tipo | Requisito |
|---|---|---|
| RNF-01 | Usabilidad | La interfaz debe adaptarse a celulares, tabletas y computadores (diseño adaptable). |
| RNF-02 | Accesibilidad | Navegación completa con teclado, etiquetas para lectores de pantalla, contraste adecuado y respeto por "reducir movimiento". |
| RNF-03 | Rendimiento | Las páginas secundarias (panel docente, banco, acerca) se descargan solo cuando se abren. |
| RNF-04 | Disponibilidad | La aplicación debe funcionar sin internet después de la primera visita (Service Worker). |
| RNF-05 | Seguridad | Cada docente solo puede ver sus propios grupos (Row Level Security). Se usa solo la llave pública de Supabase. |
| RNF-06 | Privacidad | El historial queda en el navegador. Al docente solo se envían nombre y resultados, con autorización (Ley 1581 de 2012). |
| RNF-07 | Mantenibilidad | El código debe pasar ESLint y contar con pruebas automáticas que se ejecutan en cada cambio. |
| RNF-08 | Calidad del contenido | Un script debe validar que cada pregunta del banco esté completa y bien construida. |
| RNF-09 | Robustez | Un error en una pantalla no debe dejar la aplicación en blanco ni borrar el progreso. |
| RNF-10 | Portabilidad | Debe funcionar en las versiones actuales de Chrome, Edge, Firefox y Safari, y poder instalarse como app. |
| RNF-11 | Integridad de datos | Todo dato leído del navegador se valida; los datos dañados se descartan sin afectar el resto. |
| RNF-12 | Navegación | Cada página tiene su dirección y funciona con los botones "atrás" y "adelante" del navegador. |
| RNF-13 | Rendimiento | Ningún archivo de la compilación debe superar 500 kB; el banco y React se cargan en archivos separados. |
| RNF-14 | Actualización | Cuando se publique una versión nueva, la app debe avisar al usuario para recargar. |
| RNF-15 | Seguridad | La versión publicada envía cabeceras de seguridad (CSP sin `unsafe-inline` en scripts, `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS). |
| RNF-16 | Calidad | La cobertura de las pruebas automáticas se mide con `npm run cobertura` (más del 80 % de las líneas). |
| RNF-17 | Disponibilidad | La app avisa cuando no hay conexión y sigue funcionando. |
| RNF-18 | Seguridad | La sesión del docente se cierra tras 30 minutos sin actividad. |
| RNF-19 | Integridad | El servidor rechaza resultados incoherentes y no guarda dos veces el mismo envío. |
| RNF-20 | Recuperación | Debe existir una copia verificable de la base de datos que se pueda restaurar sin sobrescribir. |
