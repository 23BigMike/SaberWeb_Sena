# 2. Casos de uso

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR

## 2.1 Actores

| Actor | Descripción |
|---|---|
| Estudiante | Persona que practica para el examen. No necesita cuenta. |
| Docente | Crea grupos y consulta los resultados de sus estudiantes. Tiene cuenta con correo y contraseña. |
| Supabase | Sistema externo: base de datos, autenticación y reglas de seguridad. |

## 2.2 Diagrama

```mermaid
flowchart LR
  E((Estudiante))
  D((Docente))
  S[(Supabase)]
  E --> CU1[CU-01 Presentar simulacro]
  E --> CU2[CU-02 Configurar práctica]
  E --> CU3[CU-03 Revisar resultados]
  E --> CU4[CU-04 Repasar errores / practicar habilidad]
  E --> CU5[CU-05 Consultar progreso y logros]
  E --> CU6[CU-06 Respaldar progreso]
  E --> CU7[CU-07 Explorar banco de preguntas]
  E --> CU8[CU-08 Unirse a un grupo]
  E --> CU11[CU-11 Consultar estadísticas y meta]
  E --> CU12[CU-12 Repaso inteligente]
  E --> CU13[CU-13 Guardar y practicar preguntas]
  E --> CU14[CU-14 Simulacro completo]
  E --> CU15[CU-15 Reto del día]
  E --> CU16[CU-16 Notas personales]
  E --> CU17[CU-17 Ajustes de accesibilidad]
  E --> CU18[CU-18 Consultar la guía del examen]
  D --> CU9[CU-09 Gestionar cuenta y grupos]
  D --> CU10[CU-10 Consultar resultados del grupo]
  CU8 --> S
  CU3 -. envía resultado .-> S
  CU9 --> S
  CU10 --> S
```

## 2.3 Especificación

### CU-01 Presentar simulacro
- **Actor:** Estudiante
- **Precondición:** ninguna.
- **Flujo principal:**
  1. El estudiante pulsa "Comenzar Simulacro".
  2. El sistema elige 10 preguntas equilibradas y mezcla sus opciones.
  3. El sistema muestra la pregunta con su contexto, tabla o gráfica y el temporizador.
  4. El estudiante elige una opción (con clic o con las teclas A–D).
  5. En modo estudio, el sistema muestra si acertó y la explicación.
  6. Se repiten los pasos 3 a 5 hasta la última pregunta.
  7. El sistema calcula los resultados y los guarda en el historial (CU-03).
- **Flujos alternos:**
  - *3a. Se acaba el tiempo:* la pregunta queda sin responder y cuenta como incorrecta.
  - *4a. El estudiante sale:* el simulacro queda guardado y en la portada aparece "Continuar".
- **Postcondición:** el intento queda en el historial; si el estudiante pertenece a un grupo, se envía al docente.

### CU-02 Configurar práctica
- **Actor:** Estudiante
- **Flujo:** en "Practica a tu manera" elige pruebas, dificultad, cantidad (10/20/30/50), con o sin tiempo y modo estudio o examen. El sistema indica cuántas preguntas hay disponibles y pulsa "Empezar práctica".
- **Regla:** debe quedar al menos una prueba seleccionada.

### CU-03 Revisar resultados
- **Actor:** Estudiante
- **Flujo:** el sistema muestra porcentaje, aciertos, puntaje por prueba, puntaje global estimado (si estaban las 5 pruebas), habilidades a reforzar y la lista de preguntas con su revisión. El estudiante puede imprimir o guardar como PDF el reporte.

### CU-04 Repasar errores / practicar habilidad
- **Actor:** Estudiante
- **Flujo:** desde los resultados pulsa "Repasar mis errores" o, en una habilidad, "Practicar". El sistema inicia un simulacro solo con esas preguntas. Los repasos no se guardan en el historial.

### CU-05 Consultar progreso y logros
- **Actor:** Estudiante
- **Precondición:** al menos un simulacro terminado.
- **Flujo:** en la portada, "Tu progreso" muestra simulacros, mejor puntaje, promedio, mejor puntaje global, últimos intentos, aciertos por prueba, racha, logros y habilidades a reforzar.

### CU-06 Respaldar progreso
- **Actor:** Estudiante
- **Flujo principal:** pulsa "Descargar mi progreso" y el sistema genera un archivo `.json`.
- **Flujo de importación:** pulsa "Importar progreso", elige el archivo y el sistema lo valida, lo combina con el historial actual sin duplicar y muestra cuántos simulacros se importaron.
- **Excepción:** si el archivo no es un respaldo válido, se muestra un mensaje y no se cambia nada.

### CU-07 Explorar banco de preguntas
- **Actor:** Estudiante
- **Flujo:** abre "Banco", escribe una palabra o elige filtros; el sistema muestra los resultados paginados y el conteo por dificultad. Al abrir una pregunta ve su respuesta y explicación. Con una habilidad filtrada puede pulsar "Practicar esta habilidad".

### CU-08 Unirse a un grupo
- **Actor:** Estudiante · **Sistema externo:** Supabase
- **Flujo:** escribe el código del grupo (o abre el enlace del docente), su nombre y acepta el tratamiento de datos. El sistema verifica el código con `grupo_por_codigo` y guarda el grupo en el navegador.
- **Excepción:** código inexistente → mensaje de error.

### CU-11 Consultar estadísticas y meta
- **Actor:** Estudiante
- **Flujo:** abre **📊 Estadísticas**. El sistema muestra 8 indicadores, la gráfica de evolución con la meta, la tabla de datos, los aciertos por prueba y por dificultad, el banco visto y todas las habilidades. El estudiante mueve el control de **meta** y el sistema recalcula cuánto le falta.
- **Flujo alterno:** sin simulacros, el sistema invita a hacer el primero y permite importar un respaldo.

### CU-12 Repaso inteligente
- **Actor:** Estudiante
- **Flujo:** pulsa **🧠 Repaso inteligente** (en *Tu progreso* o en *Estadísticas*). El sistema elige 10 preguntas: primero las que falló la última vez, luego las que nunca ha visto y por último las que acertó hace más tiempo. Al terminar, el registro de cada pregunta se actualiza.

### CU-13 Guardar y practicar preguntas
- **Actor:** Estudiante
- **Flujo:** pulsa **☆ Guardar** en una pregunta (simulacro, revisión o banco); la estrella queda marcada en todas las pantallas. Luego pulsa **⭐ Practicar guardadas** o filtra el banco por *Guardadas* y pulsa **Practicar estas**.

### CU-14 Presentar el simulacro completo
- **Actor:** Estudiante
- **Flujo:** pulsa **📝 Simulacro completo tipo ICFES** en la portada o en la guía. Responde 50 preguntas (10 por prueba) en modo examen con un reloj general de 50 minutos. Puede terminar antes; si el tiempo se acaba, el sistema califica lo respondido y deja el resto sin responder.

### CU-15 Resolver el reto del día
- **Actor:** Estudiante
- **Flujo:** en la portada pulsa **Empezar reto**. Responde 5 preguntas (una por prueba), las mismas para todos ese día. Al terminar, la tarjeta muestra el resultado y la racha de días con el reto.

### CU-16 Escribir notas personales
- **Actor:** Estudiante
- **Flujo:** en la revisión de resultados o en el banco pulsa **📝 Agregar nota**, escribe (máx. 500 caracteres) y guarda. Puede editarla o borrarla, y filtrar el banco por *Con nota*.

### CU-17 Cambiar ajustes de accesibilidad
- **Actor:** Estudiante
- **Flujo:** pulsa **⚙️** en la barra superior y elige el tamaño del texto, activa el alto contraste u oculta el botón 🔊 Escuchar. Los cambios se aplican de inmediato y se recuerdan.

### CU-18 Consultar la guía del examen
- **Actor:** Estudiante
- **Flujo:** pulsa **🧭 Guía del examen** en la portada o en el pie de página. Lee la estructura del examen, el cálculo del puntaje, los consejos por prueba y la lista del día del examen.

### CU-09 Gestionar cuenta y grupos
- **Actor:** Docente
- **Flujo:** se registra o inicia sesión, crea un grupo (el sistema genera un código único de 6 caracteres), copia el código o el enlace para compartir y puede eliminar un grupo con todos sus resultados (pide confirmación).

### CU-10 Consultar resultados del grupo
- **Actor:** Docente
- **Flujo:** elige un grupo y ve los estudiantes, sus resultados, el promedio y las habilidades que más le cuestan al grupo. Puede descargar los resultados en CSV para Excel.
