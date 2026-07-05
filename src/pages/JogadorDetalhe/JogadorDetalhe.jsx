import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Badge from '../../components/Badge/Badge.jsx'
import Tooltip from '../../components/Tooltip/Tooltip.jsx'
import Modal from '../../components/Modal/Modal.jsx'
import Toast from '../../components/Toast/Toast.jsx'
import Loading from '../../components/Loading/Loading.jsx'
import { useFavoritos } from '../../hooks/useFavoritos.js'
import { siglaPosicao } from '../../utils/posicao.js'
import './JogadorDetalhe.css'

export default function JogadorDetalhe() {
  // useParams: captura o :id da URL para buscar o jogador correspondente
  const { id } = useParams()
  const navigate = useNavigate()

  const [jogador, setJogador] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [modalAberto, setModalAberto] = useState(false)
  const [toast, setToast] = useState(null)

  const { ehFavorito, favoritar } = useFavoritos()

  useEffect(() => {
    setCarregando(true)
    const timer = setTimeout(() => {
      import('../../data/jogadores.json').then((module) => {
        const encontrado = module.default.find((j) => j.id === id)
        setJogador(encontrado ?? null)
        setCarregando(false)
      })
    }, 400)
    return () => clearTimeout(timer)
  }, [id])

  function confirmarFavorito() {
    favoritar(id)
    setModalAberto(false)
    setToast({ message: `${jogador.nome} adicionado aos favoritos!`, tone: 'success' })
  }

  if (carregando) {
    return (
      <div className="page">
        <Loading label="Carregando..." />
      </div>
    )
  }

  if (!jogador) {
    return (
      <div className="page">
        <div className="container jogador-detalhe__erro">
          <p>Não encontramos esse jogador na convocação.</p>
          <button className="btn btn--primary" onClick={() => navigate('/convocados')}>
            Voltar ao elenco
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="container jogador-detalhe">
        <button className="jogador-detalhe__voltar" onClick={() => navigate(-1)}>
          ← Voltar
        </button>

        <div className="jogador-detalhe__topo">
          <div className="jogador-detalhe__avatar" aria-hidden="true">
            {jogador.nome
              .split(' ')
              .map((parte) => parte[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </div>
          <div>
            <span className="jogador-detalhe__numero">#{jogador.numero}</span>
            <h1>{jogador.nome}</h1>
            <p className="jogador-detalhe__meta">{siglaPosicao(jogador.posicao)} · {jogador.clube} · {jogador.idade} anos</p>
            <Badge status={jogador.status} />
          </div>
        </div>

        <div className="jogador-detalhe__stats">
          <div className="stat">
            <Tooltip text="Total de partidas pela Seleção">
              <span className="stat__label">Jogos</span>
            </Tooltip>
            <span className="stat__valor">{jogador.jogos}</span>
          </div>
          {'gols' in jogador && (
            <div className="stat">
              <Tooltip text="Gols marcados vestindo a camisa da Seleção">
                <span className="stat__label">Gols</span>
              </Tooltip>
              <span className="stat__valor">{jogador.gols}</span>
            </div>
          )}
          {'defesas' in jogador && (
            <div className="stat">
              <Tooltip text="Defesas realizadas na atual Copa do Mundo">
                <span className="stat__label">Defesas</span>
              </Tooltip>
              <span className="stat__valor">{jogador.defesas}</span>
            </div>
          )}
        </div>

        <button
          className="btn btn--primary jogador-detalhe__fav"
          disabled={ehFavorito(id)}
          onClick={() => setModalAberto(true)}
        >
          {ehFavorito(id) ? 'Nos favoritos ★' : 'Favoritar jogador'}
        </button>
      </div>

      {modalAberto && (
        <Modal
          title="Favoritar jogador"
          onConfirm={confirmarFavorito}
          onCancel={() => setModalAberto(false)}
        >
          Adicionar {jogador.nome} à sua lista de favoritos?
        </Modal>
      )}

      {toast && <Toast message={toast.message} tone={toast.tone} onClose={() => setToast(null)} />}
    </div>
  )
}
