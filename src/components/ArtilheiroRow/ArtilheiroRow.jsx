import './ArtilheiroRow.css'

// Componente reutilizado nas duas abas da página de Artilheiros (geral e Copas do Mundo)
export default function ArtilheiroRow({ posicao, artilheiro, detalheValor }) {
  return (
    <div className={`artilheiro-row ${posicao <= 3 ? 'artilheiro-row--pódio' : ''}`}>
      <span className="artilheiro-row__posicao">{posicao}º</span>
      <span className="artilheiro-row__nome">{artilheiro.nome}</span>
      <span className="artilheiro-row__detalhe">{detalheValor}</span>
      <span className="artilheiro-row__gols">
        {artilheiro.gols} <span className="artilheiro-row__gols-label">gols</span>
      </span>
    </div>
  )
}
