import { useEffect } from 'react'
import './Toast.css'

// Feedback visual de sucesso/erro após ações do usuário (ex: favoritar jogador)
export default function Toast({ message, tone = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2800)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className={`toast toast--${tone}`} role="status">
      {message}
    </div>
  )
}
