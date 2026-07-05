import './Badge.css'

const VARIANTS = {
  titular: { label: 'Titular', tone: 'success' },
  reserva: { label: 'Reserva', tone: 'neutral' },
  lesionado: { label: 'Lesionado', tone: 'danger' },
}

// Componente reutilizado em JogadorCard e na página de detalhe do jogador
export default function Badge({ status, children }) {
  if (children) {
    return <span className="badge badge--neutral">{children}</span>
  }

  const variant = VARIANTS[status] ?? VARIANTS.reserva
  return <span className={`badge badge--${variant.tone}`}>{variant.label}</span>
}
