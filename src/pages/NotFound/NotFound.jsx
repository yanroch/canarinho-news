import { useNavigate } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="page">
      <div className="container not-found">
        <span className="not-found__cartao" aria-hidden="true" />
        <h1>Erro 404</h1>
        <p>Conteúdo não encontrado. Essa página levou cartão vermelho e foi expulsa de campo!</p>
        <button className="btn btn--primary" onClick={() => navigate('/')}>
          Voltar para o início
        </button>
      </div>
    </div>
  )
}
