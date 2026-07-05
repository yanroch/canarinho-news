export const SIGLA_POSICAO = {
  Goleiro: 'GOL',
  Zagueiro: 'ZAG',
  Lateral: 'LAT',
  'Meio-campista': 'MEI',
  Atacante: 'ATA',
}

export function siglaPosicao(posicao) {
  return SIGLA_POSICAO[posicao] ?? posicao
}
