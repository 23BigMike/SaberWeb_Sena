const ICONOS = { error: '⚠️', exito: '✅', advertencia: '⏳', info: 'ℹ️' }

// Mensaje para el usuario. tipo: 'error' | 'exito' | 'advertencia' | 'info'
// Los errores se anuncian de inmediato en los lectores de pantalla (role="alert").
export default function Aviso({ tipo = 'info', icono = ICONOS[tipo], className = '', children, ...props }) {
  return (
    <div className={`aviso aviso-${tipo} ${className}`.trim()} role={tipo === 'error' ? 'alert' : 'status'} {...props}>
      {icono && <span className="aviso-icono" aria-hidden="true">{icono}</span>}
      <div className="aviso-texto">{children}</div>
    </div>
  )
}
