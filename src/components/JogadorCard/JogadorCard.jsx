import { useNavigate } from 'react-router-dom'
import Badge from '../Badge/Badge.jsx'
import { siglaPosicao } from '../../utils/posicao.js'
import './JogadorCard.css'

// Componente reutilizado na página de Elenco e em destaques da Home
export default function JogadorCard({ jogador }) {
  // useNavigate: leva o usuário até a página de detalhe do jogador
  const navigate = useNavigate()

  return (
    <button className="jogador-card" onClick={() => navigate(`/jogador/${jogador.id}`)}>
      <div className="jogador-card__top">
        <span className="jogador-card__numero">{String(jogador.numero).padStart(2, '0')}</span>
        <Badge status={jogador.status} />
      </div>
      <h3 className="jogador-card__nome">{jogador.nome}</h3>
      <p className="jogador-card__meta">{siglaPosicao(jogador.posicao)} · {jogador.clube}</p>
    </button>
  )
}
