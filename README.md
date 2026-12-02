# Busca Filmes - API TMDB

Aplicação web em React desenvolvida como parte de uma atividade proposta pela formação **+praTI**, consumindo a API do The Movie Database (TMDB) para listar filmes populares, buscar por título com paginação, visualizar detalhes e salvar favoritos no `localStorage`.

## Demonstração

- **Aplicação:** https://busca-filmes-tmdb.vercel.app

## Funcionalidades

- Listagem inicial de filmes populares
- Busca de filmes por título
- Paginação de resultados
- Página de detalhes com pôster, nota, data de lançamento, gêneros e sinopse
- Lista de favoritos persistida no `localStorage`
- Tratamento de estados de carregamento e erro

## Tecnologias

- React 18
- Vite
- React Router DOM
- Tailwind CSS
- API do TMDB

## Como executar localmente

### Pré-requisitos

- Node.js 18 ou superior
- Uma chave gratuita da API do [TMDB](https://www.themoviedb.org/settings/api)

### Passo a passo

```bash
git clone https://github.com/mgbmoura/busca-filmes-tmdb.git
cd busca-filmes-tmdb/api-tmdb
npm install
```

Crie o arquivo `.env` a partir do `.env.example` e informe sua chave do TMDB:

```bash
cp .env.example .env
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação ficará disponível em `http://localhost:5173`.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Pré-visualiza o build de produção localmente |
| `npm run lint` | Executa a verificação do ESLint |

## Autor

Marcelo Giulian - [GitHub](https://github.com/mgbmoura) | [LinkedIn](https://www.linkedin.com/in/marcelo-giulian)
