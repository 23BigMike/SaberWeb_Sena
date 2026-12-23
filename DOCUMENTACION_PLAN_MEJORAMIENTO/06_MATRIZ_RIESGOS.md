# 6. Matriz de riesgos

**Proyecto:** SaberWeb SENA · **Autor:** MIGUEL ANGEL NARVAEZ MONTUFAR · ADSO 32 · Ficha 3186698 · **Versión:** 6.1.0

Nivel = probabilidad × impacto (1 bajo, 2 medio, 3 alto): 1–2 bajo, 3–4 medio, 6–9 alto. Se valora **después** de las medidas implementadas.

| # | Riesgo | Causa | Consecuencia | Prob. | Impacto | Nivel | Mitigación | Estado |
|---|---|---|---|---|---|---|---|---|
| R1 | La base publicada difiere del esquema documentado | Un cambio hecho a mano | Los controles del servidor no rigen | 1 | 3 | 3 medio | Comparada el 22 de diciembre de 2026: idéntica. Repetir con `verificacion.sql` tras cada cambio | Mitigado |
| R2 | Un estudiante inventa un resultado coherente o usa otro nombre | No tiene cuenta | Dato falso para el docente | 2 | 2 | 4 medio | Coherencia y límite de envíos; el docente contrasta | Aceptado |
| R3 | Pérdida de la base de datos | Borrado o falla del servicio | Se pierden grupos y resultados | 1 | 3 | 3 medio | Copia diaria programada y probada en producción el 23 de diciembre de 2026; conviene guardar otra fuera del equipo | Mitigado |
| R4 | El correo de confirmación o de recuperación no llega | El correo incluido en Supabase solo escribe a los miembros del equipo del proyecto y envía 2 mensajes por hora | El docente no puede entrar | 2 | 2 | 4 medio | Recuperación implementada en la app; falta configurar un SMTP propio | **Abierto** |
| R5 | Contraseña débil creada por fuera de la app | Esa regla se configura en Supabase | Cuenta fácil de adivinar | 1 | 2 | 2 bajo | Auth → Providers → Email: mínimo 8, letras y números. Configurado por el responsable, según confirmó el 23 de diciembre de 2026 | Mitigado |
| R6 | Se borran los datos del navegador | Limpieza o cambio de equipo | Se pierde el progreso | 2 | 2 | 4 medio | Archivo de respaldo y aviso si no se puede guardar | Mitigado |
| R7 | Robo de sesión por código inyectado | El token está en `localStorage` | Acceso a los datos de un docente | 1 | 3 | 3 medio | CSP estricta, React escapa el texto, cierre por inactividad | Mitigado |
| R8 | Se filtra la clave secreta | Mal manejo del archivo | Acceso total | 1 | 3 | 3 medio | Archivo ignorado por Git, sin prefijo `VITE_`; rotarla | Mitigado |
| R9 | Alguien adivina un código de grupo | Código de 6 caracteres | Puede enviar resultados, no leerlos | 1 | 2 | 2 bajo | Más de mil millones de combinaciones, generador criptográfico | Mitigado |
| R10 | Tratamiento de datos de menores | Se guardan nombres | Incumplir la Ley 1581 de 2012 | 1 | 3 | 3 medio | Autorización obligatoria, datos mínimos, borrado con el grupo | Mitigado |
| R11 | Cualquier persona se registra como docente | Registro abierto | Cuentas ajenas al colegio, sin acceso a datos de otros | 2 | 1 | 2 bajo | RLS; suspender la cuenta | Aceptado |
| R12 | Dependencia de Supabase y Vercel | Servicios externos | Panel no disponible | 1 | 2 | 2 bajo | El simulacro funciona sin conexión y los envíos quedan pendientes | Mitigado |
