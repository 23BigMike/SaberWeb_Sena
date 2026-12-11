// supabase.js — Conexión con Supabase (panel docente y envío de resultados).
// Las claves vienen de .env.local (en tu equipo) o de las variables de entorno de Vercel.
// La "publishable key" es pública por diseño: lo que protege los datos son las reglas
// de seguridad (Row Level Security) de supabase/esquema.sql.
import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const clave = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const supabase = url && clave
  ? createClient(url, clave, {
      // implicit: el enlace de confirmación funciona aunque se abra en otro dispositivo
      auth: { persistSession: true, detectSessionInUrl: true, flowType: 'implicit' },
    })
  : null
