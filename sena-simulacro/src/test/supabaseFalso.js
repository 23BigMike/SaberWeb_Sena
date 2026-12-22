// Cliente de Supabase falso para las pruebas: responde con datos en memoria,
// sin conectarse a internet.
import { vi } from 'vitest'

// Consulta encadenable: from('x').select().eq().order().range() → { data, error }
// Con single() o maybeSingle() entrega la primera fila, como Supabase.
function consulta(resultado) {
  let una = false
  const peticion = { accion: 'select' }
  const accion = (nombre) => (valores) => { Object.assign(peticion, { accion: nombre, valores }); return q }
  const primera = () => { una = true; return q }
  const q = {
    select: () => q, eq: () => q, order: () => q,
    range: (desde, hasta) => { Object.assign(peticion, { desde, hasta }); return q },
    single: primera, maybeSingle: primera,
    insert: accion('insert'), update: accion('update'), delete: accion('delete'),
    then: (ok, mal) => Promise.resolve(typeof resultado === 'function' ? resultado(peticion) : resultado)
      .then(r => (una && Array.isArray(r.data) ? { ...r, data: r.data[0] ?? null } : r))
      .then(ok, mal),
  }
  return q
}

export const PERFIL = { nombre: 'Ana Ruiz', rol: 'docente', activo: true }
export const SESION = { user: { id: 'u1', email: 'profe@colegio.edu.co' } }

// tablas: { nombre: { data, error } } o una función que recibe { accion, valores, desde, hasta }
export function crearSupabaseFalso({ sesion = null, tablas = {}, rpc = {} } = {}) {
  tablas = { perfiles: { data: [PERFIL], error: null }, ...tablas }
  let escuchar = () => {}
  const cliente = {
    rpc: vi.fn(async (nombre, args) => {
      const r = rpc[nombre]
      if (!r) return { data: null, error: { message: `rpc ${nombre} no definida` } }
      return typeof r === 'function' ? r(args) : r
    }),
    from: vi.fn((tabla) => consulta(tablas[tabla] ?? { data: [], error: null })),
    auth: {
      getSession: vi.fn(async () => ({ data: { session: sesion } })),
      onAuthStateChange: vi.fn((cb) => {
        escuchar = cb
        return { data: { subscription: { unsubscribe: () => {} } } }
      }),
      signInWithPassword: vi.fn(async () => ({ error: { message: 'Invalid login credentials' } })),
      signUp: vi.fn(async () => ({ data: { session: null }, error: null })),
      resetPasswordForEmail: vi.fn(async () => ({ data: {}, error: null })),
      updateUser: vi.fn(async () => ({ data: {}, error: null })),
      signOut: vi.fn(async ({ scope } = {}) => { if (scope !== 'others') escuchar('SIGNED_OUT', null); return { error: null } }),
    },
  }
  return cliente
}
