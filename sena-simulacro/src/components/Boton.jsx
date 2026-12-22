// Botón único de la aplicación (estilos en styles/Sistema.css).
// variante: 'primario' | 'acento' | 'secundario' | 'peligro' | 'peligro-suave' | 'texto' | 'claro'
// tamano: 'pequeno' | 'normal' | 'grande'
// cargando: lo desactiva y muestra el indicador mientras termina la operación
export default function Boton({
  variante = 'secundario', tamano = 'normal', cargando = false, disabled = false,
  type = 'button', className = '', children, ...props
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variante} ${tamano !== 'normal' ? `btn-${tamano}` : ''} ${className}`.replace(/\s+/g, ' ').trim()}
      disabled={disabled || cargando}
      aria-busy={cargando || undefined}
      {...props}
    >
      {cargando && <span className="btn-indicador" aria-hidden="true" />}
      {children}
    </button>
  )
}
