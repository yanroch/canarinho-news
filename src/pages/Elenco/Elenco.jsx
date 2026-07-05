import { useEffect, useMemo, useState } from 'react'
import SearchBar from '../../components/SearchBar/SearchBar.jsx'
import JogadorCard from '../../components/JogadorCard/JogadorCard.jsx'
import Loading from '../../components/Loading/Loading.jsx'
import { siglaPosicao } from '../../utils/posicao.js'
import './Elenco.css'

const POSICOES = ['Todos', 'Goleiro', 'Zagueiro', 'Lateral', 'Meio-campista', 'Atacante']

export default function Elenco() {
  const [jogadores, setJogadores] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [busca, setBusca] = useState('')
  const [posicaoAtiva, setPosicaoAtiva] = useState('Todos')

  // Simula requisição ao servidor lendo o JSON local
  useEffect(() => {
    setCarregando(true)
    const timer = setTimeout(() => {
      import('../../data/jogadores.json').then((module) => {
        setJogadores(module.default)
        setCarregando(false)
      })
    }, 450)
    return () => clearTimeout(timer)
  }, [])

  const jogadoresFiltrados = useMemo(() => {
    return jogadores.filter((jogador) => {
      const combinaBusca = jogador.nome.toLowerCase().includes(busca.toLowerCase())
      const combinaPosicao = posicaoAtiva === 'Todos' || jogador.posicao === posicaoAtiva
      return combinaBusca && combinaPosicao
    })
  }, [jogadores, busca, posicaoAtiva])

  return (
    <div className="page">
      <div className="container">
        <div className="elenco__header">
          <h1>Convocados</h1>
          <p className="elenco__subtitulo">Copa do Mundo 2026</p>
        </div>

        <div className="elenco__filtros">
          <SearchBar value={busca} onChange={setBusca} placeholder="Buscar jogador..." />
          <div className="elenco__chips">
            {POSICOES.map((posicao) => (
              <button
                key={posicao}
                className={`elenco__chip ${posicaoAtiva === posicao ? 'elenco__chip--ativo' : ''}`}
                onClick={() => setPosicaoAtiva(posicao)}
              >
                {posicao === 'Todos' ? posicao : siglaPosicao(posicao)}
              </button>
            ))}
          </div>
        </div>

        {carregando ? (
          <Loading label="Carregando..." />
        ) : jogadoresFiltrados.length === 0 ? (
          <p className="elenco__vazio">Nenhum jogador encontrado.</p>
        ) : (
          <div className="elenco__grid">
            {jogadoresFiltrados.map((jogador) => (
              <JogadorCard key={jogador.id} jogador={jogador} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
