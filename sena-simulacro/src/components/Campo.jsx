import { useId } from 'react'

// Campo de formulario: etiqueta, control, ayuda y mensaje de error enlazados para
// lectores de pantalla. como: 'input' | 'select' | 'textarea'
export default function Campo({ etiqueta, ayuda, error, como: Control = 'input', className = '', id, required, children, ...props }) {
  const generado = useId()
  const idCampo = id ?? generado
  const descripcion = [error && `${idCampo}-error`, ayuda && `${idCampo}-ayuda`].filter(Boolean).join(' ')
  return (
    <div className={`campo ${error ? 'con-error' : ''} ${className}`.replace(/\s+/g, ' ').trim()}>
      <label htmlFor={idCampo} className={required ? 'campo-requerido' : undefined}>{etiqueta}</label>
      <Control
        id={idCampo}
        className="campo-control"
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={descripcion || undefined}
        {...props}
      >
        {children}
      </Control>
      {error && <p className="campo-error" id={`${idCampo}-error`}>{error}</p>}
      {ayuda && <p className="campo-ayuda" id={`${idCampo}-ayuda`}>{ayuda}</p>}
    </div>
  )
}
