import { useState } from 'react'
import './Tooltip.css'

// Componente reutilizado para explicar estatísticas e ícones em várias páginas
export default function Tooltip({ text, children }) {
  const [visible, setVisible] = useState(false)

  return (
    <span
      className="tooltip"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      tabIndex={0}
    >
      {children}
      {visible && (
        <span className="tooltip__bubble" role="tooltip">
          {text}
        </span>
      )}
    </span>
  )
}
