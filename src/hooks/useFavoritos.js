import { useState } from 'react'

// Hook customizado que encapsula a lógica de favoritar jogadores
export function useFavoritos() {
  const [favoritos, setFavoritos] = useState([])

  function favoritar(id) {
    setFavoritos((atual) => (atual.includes(id) ? atual : [...atual, id]))
  }

  function ehFavorito(id) {
    return favoritos.includes(id)
  }

  return { favoritos, favoritar, ehFavorito }
}
