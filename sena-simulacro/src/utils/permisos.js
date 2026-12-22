// permisos.js — Roles de la aplicación y qué puede hacer cada uno en la interfaz.
// Es solo para mostrar u ocultar opciones: quien autoriza de verdad es la base de
// datos (políticas RLS y permisos de supabase/esquema.sql).

export const ROLES = {
  estudiante: { nombre: 'Estudiante', icono: '🎓', acciones: ['practicar', 'unirse-a-grupo'] },
  docente:    { nombre: 'Docente',    icono: '👩‍🏫', acciones: ['practicar', 'administrar-grupos', 'editar-perfil'] },
}

// perfil: { rol, activo } de la cuenta, o null si nadie ha iniciado sesión
export function puede(perfil, accion) {
  if (!perfil) return ROLES.estudiante.acciones.includes(accion)
  if (!perfil.activo) return accion === 'practicar'
  return Boolean(ROLES[perfil.rol]?.acciones.includes(accion))
}
