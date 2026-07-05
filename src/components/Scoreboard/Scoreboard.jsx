import { useEffect, useState } from 'react'
import './Scoreboard.css'

// Data e hora da grande final da Copa do Mundo 2026
const DATA_FINAL = '2026-07-19T16:00:00'

function calcularTempoRestante(dataAlvo) {
  const diferenca = dataAlvo.getTime() - Date.now()
  if (diferenca <= 0) return null

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24))
  const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24)
  const minutos = Math.floor((diferenca / (1000 * 60)) % 60)
  const segundos = Math.floor((diferenca / 1000) % 60)

  return { dias, horas, minutos, segundos }
}

function formatarDataCurta(dataISO) {
  const [ano, mes, dia] = dataISO.split('-')
  return `${Number(dia)}/${Number(mes)}`
}

function formatarDiaSemana(dataISO) {
  const data = new Date(`${dataISO}T00:00:00`)
  return data.toLocaleDateString('pt-BR', { weekday: 'long' })
}

// Elemento de assinatura: placar estilo transmissão esportiva.
// O texto mostra o próximo jogo do Brasil, mas o contador regressivo aponta
// sempre para a grande final da Copa do Mundo 2026.
export default function Scoreboard({ proximoJogo }) {
  const dataAlvo = new Date(DATA_FINAL)
  const [tempo, setTempo] = useState(() => calcularTempoRestante(dataAlvo))

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTempo(calcularTempoRestante(dataAlvo))
    }, 1000)
    return () => clearInterval(intervalo)
  }, [dataAlvo])

  if (!tempo) return null

  const unidades = [
    { valor: tempo.dias, label: 'dias' },
    { valor: tempo.horas, label: 'horas' },
    { valor: tempo.minutos, label: 'min' },
    { valor: tempo.segundos, label: 'seg' },
  ]

  return (
    <div className="scoreboard">
      <div className="container scoreboard__bar">
        <div className="scoreboard__jogo">
          <span className="scoreboard__bola" aria-hidden="true">⚽</span>
          <span className="scoreboard__label">Próximo jogo · {proximoJogo.fase} da Copa do Mundo</span>
          <span className="scoreboard__confronto">
            Brasil x {proximoJogo.adversario}, {formatarDataCurta(proximoJogo.data)} (
            {formatarDiaSemana(proximoJogo.data)}), às {Number(proximoJogo.hora.split(':')[0])}h
          </span>
        </div>
        <div className="scoreboard__contador-wrap">
          <span className="scoreboard__contador-titulo">Contagem para o Hexa</span>
          <div className="scoreboard__contador" role="timer" aria-label="Contagem regressiva para a grande final da Copa do Mundo 2026">
            {unidades.map((unidade) => (
              <div key={unidade.label} className="scoreboard__unidade">
                <span className="scoreboard__valor">{String(unidade.valor).padStart(2, '0')}</span>
                <span className="scoreboard__unidade-label">{unidade.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
