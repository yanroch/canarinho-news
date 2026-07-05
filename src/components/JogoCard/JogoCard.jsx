import './JogoCard.css'

function formatarData(dataISO) {
  const data = new Date(`${dataISO}T00:00:00`)
  return data.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

export default function JogoCard({ jogo }) {
  const encerrado = jogo.status === 'encerrado'

  return (
    <div className="jogo-card">
      <div className="jogo-card__fase">{jogo.fase}</div>
      <div className="jogo-card__confronto">
        <span className="jogo-card__time">Brasil</span>
        {encerrado ? (
          <span className="jogo-card__placar">
            {jogo.placarBrasil} - {jogo.placarAdversario}
          </span>
        ) : (
          <span className="jogo-card__vs">x</span>
        )}
        <span className="jogo-card__time">{jogo.adversario}</span>
      </div>
      <div className="jogo-card__detalhes">
        <span>{formatarData(jogo.data)} · {jogo.hora}</span>
        <span>{jogo.local}</span>
      </div>
    </div>
  )
}
