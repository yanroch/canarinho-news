import { useEffect, useState } from 'react'
import Scoreboard from '../../components/Scoreboard/Scoreboard.jsx'
import NewsCard from '../../components/NewsCard/NewsCard.jsx'
import JogoCard from '../../components/JogoCard/JogoCard.jsx'
import Loading from '../../components/Loading/Loading.jsx'
import './Home.css'

export default function Home() {
  const [noticias, setNoticias] = useState([])
  const [jogos, setJogos] = useState([])
  const [carregando, setCarregando] = useState(true)

  // Simula uma requisição a um servidor: lê os JSONs locais com um pequeno atraso
  useEffect(() => {
    setCarregando(true)
    const timer = setTimeout(() => {
      Promise.all([
        import('../../data/noticias.json'),
        import('../../data/jogos.json'),
      ]).then(([noticiasModule, jogosModule]) => {
        setNoticias(noticiasModule.default)
        setJogos(jogosModule.default)
        setCarregando(false)
      })
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  if (carregando) {
    return (
      <div className="page">
        <Loading label="Carregando..." />
      </div>
    )
  }

  const destaque = noticias.find((n) => n.destaque)
  const demaisNoticias = noticias.filter((n) => !n.destaque)
  const proximoJogo = jogos.find((j) => j.status === 'agendado')
  const jogosRecentes = jogos.filter((j) => j.status === 'encerrado')

  return (
    <>
      {proximoJogo && <Scoreboard proximoJogo={proximoJogo} />}

      <div className="page">
        <div className="container">
          <section className="home__section">
            <h2 className="home__section-title">Destaque</h2>
            {destaque && <NewsCard noticia={destaque} destaque />}
          </section>

          <section className="home__section">
            <h2 className="home__section-title">Últimas notícias</h2>
            <div className="home__grid">
              {demaisNoticias.map((noticia) => (
                <NewsCard key={noticia.id} noticia={noticia} />
              ))}
            </div>
          </section>

          <section className="home__section">
            <h2 className="home__section-title">Resultados do Brasil na Copa do Mundo de 2026</h2>
            <div className="home__grid home__grid--jogos">
              {jogosRecentes.map((jogo) => (
                <JogoCard key={jogo.id} jogo={jogo} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
