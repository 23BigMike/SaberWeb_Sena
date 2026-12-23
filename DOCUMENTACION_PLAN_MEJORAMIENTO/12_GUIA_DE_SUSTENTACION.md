# 12. Guía de sustentación

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

## 12.1 Preparación
1. Ejecutar la migración y la verificación ([manual, 11.3](11_MANUAL_TECNICO.md)).
2. Tener dos cuentas de docente y un grupo con un resultado.
3. Abrir dos navegadores: uno como docente y otro como estudiante.
4. Tener a mano la carpeta [`evidencias/`](evidencias/) por si falla el internet.
5. Abrir la [presentación](../presentacion/Presentacion_SaberWeb_SENA.pdf) (24 diapositivas).

| Diapositivas | Tema |
|---|---|
| 1 a 12 | Proyecto: problema, objetivos, alcance, casos de uso y navegación |
| 13 y 14 | La aplicación |
| 15 | Los cinco requerimientos, antes y ahora |
| 16 y 17 | Requerimiento 1 |
| 18 y 19 | Requerimiento 2 |
| 20, 21 y 22 | Requerimientos 3, 4 y 5 |
| 23 | Pruebas y resultados |

Si solo hay 8 minutos: 1, 15, 16, 18, 21, 22 y 23, y el resto en vivo.

## 12.2 Presentación en un minuto
SaberWeb SENA ayuda a practicar las Pruebas Saber 11°. El estudiante practica sin cuenta y sin internet; el docente crea grupos y ve los resultados. Es una aplicación React con Supabase como backend: PostgreSQL guarda, valida y autoriza.

## 12.3 Los cinco requerimientos
### 1. MER
- **Mostrar:** [`mer.png`](03_DIAGRAMA_MER/mer.png) y, en Supabase, el resultado de `verificacion.sql`.
- **Explicar:** tres tablas propias más la de cuentas; qué pasa al borrar un docente o un grupo.
- **Demostrar:** `npm test -- --project backend`. Una prueba compara el diagrama con la base real.

### 2. Arquitectura y persistencia
- **Mostrar:** [arquitectura](diagramas/arquitectura.png) y [flujo](diagramas/flujo-informacion.png).
- **Explicar:** lo compartido va en tablas; lo personal, en el navegador; las preguntas, en archivos.
- **Demostrar:** terminar un simulacro sin internet, ver que queda pendiente, reconectar y verlo en el panel. En las herramientas del navegador, *Application → Local Storage*, mostrar el JSON.

### 3. Interfaz
- **Mostrar:** la misma página en claro, oscuro y alto contraste, y en tamaño de celular.
- **Explicar:** un solo `Boton`, `Campo` y `Aviso`; los colores salen de variables.
- **Demostrar:** cambiar `--accent` en `Global.css` y ver el efecto en toda la app. Deshacer el cambio.

### 4. Validaciones
- **Demostrar en la app:** enviar vacío el formulario de unirse; crear un grupo repetido.
- **Demostrar en el servidor:** en SQL Editor, reemplazando `CODIGO`:
  ```sql
  select public.enviar_resultado('CODIGO', 'Prueba Manual', 10, 2, 100, null, 'estudio',
    '{"Inglés":{"correctas":2,"total":10}}', '{}');
  ```
  Lo rechaza `resultados_porcentaje_coherente`: 2 de 10 no es 100 %.

### 5. Usuario y permisos
- **Mostrar:** nombre y rol en la barra al navegar y durante un simulacro.
- **Demostrar:** la segunda cuenta no ve los grupos de la primera; abrir `?pagina=docente` sin sesión; suspender una cuenta y recargar.

## 12.4 Preguntas probables
| Pregunta | Respuesta |
|---|---|
| ¿Dónde está el backend? | En Supabase. Las reglas están en `esquema.sql`: funciones, restricciones, permisos y RLS |
| ¿Y si alguien modifica el JavaScript? | Solo cambia lo que ve. La base valida y autoriza de nuevo |
| ¿La clave de Supabase es pública? | Sí, está hecha para eso. Lo que protege los datos es RLS. La secreta no está en la app |
| ¿Por qué JSON y no todo en tablas? | El progreso es personal, funciona sin internet y el estudiante no tiene cuenta |
| ¿Por qué no hay administrador? | El negocio no lo tiene; suspender una cuenta es ocasional y se hace en Supabase |
| ¿Qué pasa si dos personas envían a la vez? | Cada envío es una transacción; la clave única evita duplicados |
| ¿Puede un estudiante hacer trampa? | Puede enviar un resultado coherente pero falso, porque no tiene cuenta. Es un riesgo aceptado (R2) |
| ¿Qué falta? | Lo que indica la [matriz de riesgos](06_MATRIZ_RIESGOS.md): un servidor de correo propio y guardar las copias también fuera del equipo, entre otros |
| ¿Y si el docente olvida su contraseña? | Pide un enlace con **¿Olvidaste tu contraseña?**. La app no dice si el correo tiene cuenta, el enlace sirve una vez y al guardar se cierran las otras sesiones |

## 12.5 Demostración corta (8 minutos)
| Min | Acción |
|---|---|
| 1 | Presentación y portada |
| 2 | MER y arquitectura |
| 2 | Estudiante: formulario inválido, unirse y simulacro |
| 2 | Docente: resultado, identidad y cuenta suspendida |
| 1 | `npm test` y conclusión |
