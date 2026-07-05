import { useNavigate } from 'react-router-dom'
import Tooltip from '../Tooltip/Tooltip.jsx'
import './NewsCard.css'

function formatarData(dataISO) {
  const data = new Date(`${dataISO}T00:00:00`)
  return data.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' })
}

// Componente reutilizado na Home; ao clicar, navega até o detalhe da notícia
export default function NewsCard({ noticia, destaque = false }) {
  const navigate = useNavigate()

  return (
    <button
      className={`news-card ${destaque ? 'news-card--destaque' : ''}`}
      onClick={() => navigate(`/noticia/${noticia.id}`)}
    >
      <div className="news-card__imagem-wrap">
        <img className="news-card__imagem" src={noticia.imagem} alt="" loading="lazy" />
        {noticia.credito && <span className="news-card__credito">{noticia.credito}</span>}
      </div>
      <div className="news-card__corpo">
        <Tooltip text={`Publicado em ${formatarData(noticia.data)}`}>
          <span className="news-card__categoria">{noticia.categoria}</span>
        </Tooltip>
        <h3 className="news-card__titulo">{noticia.titulo}</h3>
        <p className="news-card__resumo">{noticia.resumo}</p>
      </div>
    </button>
  )
}
