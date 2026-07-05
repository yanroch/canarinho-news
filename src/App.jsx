import { Route, Routes } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Home from './pages/Home/Home.jsx'
import Elenco from './pages/Elenco/Elenco.jsx'
import Artilheiros from './pages/Artilheiros/Artilheiros.jsx'
import JogadorDetalhe from './pages/JogadorDetalhe/JogadorDetalhe.jsx'
import NoticiaDetalhe from './pages/NoticiaDetalhe/NoticiaDetalhe.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/convocados" element={<Elenco />} />
        <Route path="/artilheiros" element={<Artilheiros />} />
        <Route path="/jogador/:id" element={<JogadorDetalhe />} />
        <Route path="/noticia/:id" element={<NoticiaDetalhe />} />
        {/* Rota coringa: qualquer URL inexistente cai na página 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
