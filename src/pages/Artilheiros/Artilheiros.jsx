import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ArtilheiroRow from '../../components/ArtilheiroRow/ArtilheiroRow.jsx'
import Loading from '../../components/Loading/Loading.jsx'
import './Artilheiros.css'

const ABAS = [
  { chave: 'copa2026', label: 'Copa 2026' },
  { chave: 'copas', label: 'Copas do Mundo' },
  { chave: 'geral', label: 'Todos os tempos' },
]

export default function Artilheiros() {
  // useSearchParams (baseado em useLocation) guarda a aba ativa na própria URL,
  // permitindo compartilhar o link já apontando para a aba certa
  const [searchParams, setSearchParams] = useSearchParams()
  const abaParam = searchParams.get('aba')
  const abaAtiva = ABAS.some((aba) => aba.chave === abaParam) ? abaParam : 'copa2026'

  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    setCarregando(true)
    const timer = setTimeout(() => {
      import('../../data/artilheiros.json').then((module) => {
        setDados(module.default)
        setCarregando(false)
      })
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  function trocarAba(chave) {
    setSearchParams(chave === 'copa2026' ? {} : { aba: chave })
  }

  const lista = dados ? dados[abaAtiva] : []

  return (
    <div className="page">
      <div className="container">
        <div className="artilheiros__header">
          <h1>Artilheiros da Seleção</h1>
        </div>

        <div className="artilheiros__tabs" role="tablist">
          {ABAS.map((aba) => (
            <button
              key={aba.chave}
              role="tab"
              aria-selected={abaAtiva === aba.chave}
              className={`artilheiros__tab ${abaAtiva === aba.chave ? 'artilheiros__tab--ativo' : ''}`}
              onClick={() => trocarAba(aba.chave)}
            >
              {aba.label}
            </button>
          ))}
        </div>

        {carregando ? (
          <Loading label="Carregando..." />
        ) : (
          <div className="artilheiros__lista">
            {lista.map((artilheiro, index) => (
              <ArtilheiroRow
                key={artilheiro.id}
                posicao={index + 1}
                artilheiro={artilheiro}
                detalheValor={
                  abaAtiva === 'geral'
                    ? `${artilheiro.jogos} jogos`
                    : abaAtiva === 'copas'
                    ? artilheiro.edicoes
                    : ''
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
