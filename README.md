# Canarinho News

O Canarinho News é um portal de notícias da Seleção Brasileira na Copa do Mundo de 2026, que desenvolvi como MVP de front-end em React para a disciplina de Full Stack Development.

A ideia foi unir duas coisas: o momento da Copa, que acompanho de perto, e os conceitos estudados nas aulas. O site reúne notícias da Seleção, a lista de convocados e os artilheiros históricos do Brasil, tudo construído com componentes reutilizáveis, navegação entre páginas e simulação de requisições a um servidor por meio da leitura de arquivos JSON locais.

Vale registrar que todos os dados do projeto (notícias, jogadores e resultados) são fictícios, criados apenas para a demonstração do MVP.

## O que dá pra fazer no site

Na página inicial, você encontra a notícia em destaque, as últimas notícias e os resultados do Brasil na Copa, além de um placar no topo com a contagem regressiva para a grande final. Cada notícia é clicável e leva a uma página própria, com imagem, crédito da foto e o texto completo.

Na aba de Convocados estão os 26 jogadores da Seleção, com busca por nome e filtro por posição (GOL, ZAG, LAT, MEI e ATA). Clicando em qualquer jogador, abre-se a página de detalhe dele, onde é possível ver suas informações e favoritá-lo — com direito a uma confirmação antes e um aviso de sucesso depois.

Já a aba de Artilheiros traz três rankings: os goleadores do Brasil na Copa de 2026, os maiores artilheiros do país em Copas do Mundo e os maiores da história da Seleção. A aba escolhida fica salva na própria URL, então dá até para compartilhar o link já apontando para o ranking certo.

E se alguém digitar um endereço que não existe, o site responde com uma página de erro 404 temática — a página "levou cartão vermelho".

## Tecnologias

O projeto foi construído com [React](https://react.dev/) 18 e [React Router](https://reactrouter.com/) 6, usando o [Vite](https://vitejs.dev/) como ferramenta de desenvolvimento. Todo o visual foi feito com CSS puro, organizado com variáveis (design tokens) para cores, tipografia e espaçamento.

## Como rodar o projeto

Antes de começar, é preciso ter o [Node.js](https://nodejs.org/) instalado (versão 18 ou superior).

```bash
# 1. Clone o repositório
git clone https://github.com/yanroch/canarinho-news.git
cd canarinho-news

# 2. Instale as dependências
npm install

# 3. Rode o projeto em modo desenvolvimento
npm run dev
```

Feito isso, o terminal mostra o endereço local (geralmente `http://localhost:5173`). É só abrir no navegador.

Se quiser gerar a versão de produção, também há dois comandos úteis:

```bash
npm run build     # gera a versão de produção na pasta dist/
npm run preview   # visualiza a build de produção localmente
```

## Como o projeto está organizado

```
public/
└── images/           # Fotos usadas nas notícias (com créditos no rodapé de cada imagem)
src/
├── components/       # Componentes reutilizáveis
│   ├── Header/
│   ├── Scoreboard/   # Placar com contagem regressiva
│   ├── NewsCard/
│   ├── JogadorCard/
│   ├── JogoCard/
│   ├── SearchBar/
│   ├── Badge/
│   ├── Tooltip/
│   ├── Modal/
│   ├── Toast/
│   ├── ArtilheiroRow/
│   └── Loading/
├── pages/            # Páginas da aplicação
│   ├── Home/
│   ├── Elenco/
│   ├── Artilheiros/
│   ├── JogadorDetalhe/
│   ├── NoticiaDetalhe/
│   └── NotFound/
├── data/             # JSONs mockados (simulam respostas de servidor)
│   ├── jogadores.json
│   ├── jogos.json
│   ├── noticias.json
│   └── artilheiros.json
├── hooks/            # Hooks customizados
│   └── useFavoritos.js
├── utils/            # Funções utilitárias
│   └── posicao.js    # Siglas das posições (GOL, ZAG, LAT, MEI, ATA)
├── App.jsx           # Definição das rotas
├── main.jsx          # Ponto de entrada
└── index.css         # Tokens de design e estilos globais
```

Cada componente e página tem seu próprio arquivo `.css` na mesma pasta, o que mantém os estilos isolados por responsabilidade e facilita a manutenção.

## Algumas decisões técnicas

A navegação entre páginas usa o `react-router-dom`, com três hooks principais: o `useNavigate` cuida do redirecionamento ao clicar nos cards de jogador e de notícia; o `useParams` captura o id direto da URL (tanto em `/jogador/:id` quanto em `/noticia/:id`) para buscar o item certo; e o `useLocation` lê a rota atual para destacar o link ativo no menu. A página de Artilheiros ainda usa o `useSearchParams` para guardar a aba ativa na URL.

Em vez de fazer requisições reais com `fetch`, os dados são lidos dos arquivos em `src/data/*.json`, com um pequeno atraso proposital via `setTimeout`. Esse atraso simula a latência de uma rede de verdade e permite demonstrar os estados de carregamento da interface.

Por fim, o layout é responsivo: a estrutura em grid se reorganiza conforme o tamanho da tela, com breakpoints pensados para desktop, tablet e celular.
