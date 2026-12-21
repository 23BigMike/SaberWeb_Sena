// Verifica que la política de seguridad (vercel.json) siga siendo válida para la app.
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'

// Las pruebas se ejecutan desde la carpeta sena-simulacro
const leer = (archivo) => readFileSync(resolve(process.cwd(), archivo), 'utf8')
const vercel = JSON.parse(leer('vercel.json'))
const cabeceras = Object.fromEntries(vercel.headers.find(h => h.source === '/(.*)').headers.map(h => [h.key, h.value]))
const csp = cabeceras['Content-Security-Policy']

describe('cabeceras de seguridad', () => {
  it('cada script en línea de index.html está autorizado por su huella (hash)', () => {
    const scripts = [...leer('index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1])
    expect(scripts.length).toBeGreaterThan(0)
    for (const s of scripts) {
      const huella = `'sha256-${createHash('sha256').update(s).digest('base64')}'`
      // Si falla: se editó el script de index.html; actualiza la huella en vercel.json
      expect(csp).toContain(huella)
    }
  })

  it('bloquea marcos, objetos y orígenes no autorizados', () => {
    expect(csp).toMatch(/default-src 'self'/)
    expect(csp).toMatch(/frame-ancestors 'none'/)
    expect(csp).toMatch(/object-src 'none'/)
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-(inline|eval)'/)
    expect(cabeceras['X-Content-Type-Options']).toBe('nosniff')
    expect(cabeceras['X-Frame-Options']).toBe('DENY')
  })

  it('permite los servicios que usa la app (fuentes y Supabase)', () => {
    expect(csp).toContain('https://fonts.googleapis.com')
    expect(csp).toContain('https://fonts.gstatic.com')
    expect(csp).toContain('https://*.supabase.co')
  })
})
