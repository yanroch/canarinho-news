import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Loading from '../../components/Loading/Loading.jsx'
import './NoticiaDetalhe.css'

function formatarData(dataISO) {
  const data = new Date(`${dataISO}T00:00:00`)
  return data.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}

export default function NoticiaDetalhe() {
  // useParams: captura o :id da URL para buscar a notícia correspondente
  const { id } = useParams()
  const navigate = useNavigate()

  const [noticia, setNoticia] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    setCarregando(true)
    const timer = setTimeout(() => {
      import('../../data/noticias.json').then((module) => {
        const encontrada = module.default.find((n) => n.id === id)
        setNoticia(encontrada ?? null)
        setCarregando(false)
      })
    }, 400)
    return () => clearTimeout(timer)
  }, [id])

  if (carregando) {
    return (
      <div className="page">
        <Loading label="Carregando..." />
      </div>
    )
  }

  if (!noticia) {
    return (
      <div className="page">
        <div className="container noticia-detalhe__erro">
          <p>Não encontramos essa notícia.</p>
          <button className="btn btn--primary" onClick={() => navigate('/')}>
            Voltar para o início
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="container noticia-detalhe">
        <button className="noticia-detalhe__voltar" onClick={() => navigate(-1)}>
          ← Voltar
        </button>

        <span className="noticia-detalhe__categoria">{noticia.categoria}</span>
        <h1 className="noticia-detalhe__titulo">{noticia.titulo}</h1>
        <p className="noticia-detalhe__data">Publicado em {formatarData(noticia.data)}</p>

        <div className="noticia-detalhe__imagem-wrap">
          <img className="noticia-detalhe__imagem" src={noticia.imagem} alt="" />
          {noticia.credito && <span className="noticia-detalhe__credito">{noticia.credito}</span>}
        </div>

        <p className="noticia-detalhe__resumo">{noticia.resumo}</p>
      </div>
    </div>
  )
}
