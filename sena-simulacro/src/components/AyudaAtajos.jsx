import Dialogo from './Dialogo.jsx'

const ATAJOS = [
  [['A', 'B', 'C', 'D'], 'Elegir una opción en el simulacro'],
  [['Enter'], 'Continuar a la siguiente pregunta'],
  [['?'], 'Abrir esta ayuda'],
  [['Esc'], 'Cerrar ventanas y paneles'],
  [['Tab'], 'Moverse entre botones y enlaces'],
  [['Alt', '←'], 'Volver a la página anterior (navegador)'],
]

export default function AyudaAtajos({ onCerrar }) {
  return (
    <Dialogo titulo="⌨️ Atajos de teclado" onCerrar={onCerrar}>
      <table className="tabla atajos-tabla">
        <tbody>
          {ATAJOS.map(([teclas, que]) => (
            <tr key={que}>
              <td>{teclas.map(t => <kbd key={t}>{t}</kbd>)}</td>
              <td>{que}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Dialogo>
  )
}
