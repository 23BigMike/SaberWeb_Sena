// Cliente de Supabase falso para las pruebas: responde con datos en memoria,
// sin conectarse a internet.
import { vi } from 'vitest'

// Consulta encadenable: from('x').select().eq().order().limit() → { data, error }
function consulta(resultado) {
  const q = {
    select: () => q, eq: () => q, order: () => q, limit: () => q, single: () => q,
    insert: vi.fn(() => q), delete: vi.fn(() => q),
    then: (ok, mal) => Promise.resolve(typeof resultado === 'function' ? resultado() : resultado).then(ok, mal),
  }
  return q
}

export function crearSupabaseFalso({ sesion = null, tablas = {}, rpc = {} } = {}) {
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
      signOut: vi.fn(async () => { escuchar('SIGNED_OUT', null) }),
    },
  }
  return cliente
}
