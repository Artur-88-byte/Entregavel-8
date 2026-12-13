# Atlas — Explorador de Países

Aplicação web responsiva para pesquisar países e consultar informações como bandeira, capital, região, população, idiomas, moedas e área. Os dados são carregados em tempo real pela [REST Countries API](https://restcountries.com/).

## Acesso ao projeto

- **Deploy:** adicione aqui a URL publicada na Vercel ou Netlify após o primeiro deploy.
- **Repositório:** https://github.com/Artur-88-byte/Entregavel-8

## Funcionalidades

- Listagem de países obtida por API pública.
- Busca por nome do país.
- Filtro por região.
- Página de detalhes com rota dinâmica para cada país.
- Estados de carregamento, erro e resultado vazio.
- Layout responsivo para celular, tablet e desktop.
- Navegação SPA com React Router e fallback de rotas para hospedagem.

## Tecnologias utilizadas

- React 18 — componentes e estado da interface.
- Vite — servidor de desenvolvimento e build de produção.
- Tailwind CSS — estilização responsiva.
- React Router DOM — navegação entre páginas.
- REST Countries API — dados públicos dos países.
- JavaScript (ES Modules), HTML5 e CSS3.
- Vercel ou Netlify — hospedagem sugerida.

## Capturas de tela

Inclua as capturas reais do projeto nestes caminhos para exibi-las no GitHub:

| Desktop | Mobile |
|---|---|
| ![Tela desktop](docs/desktop.png) | ![Tela mobile](docs/mobile.png) |

> Para completar esta seção, salve uma captura da página inicial em tela grande como `docs/desktop.png` e outra em largura de celular como `docs/mobile.png`.

## Como executar localmente

**Pré-requisitos:** Node.js 20 ou superior e npm.

1. Clone o repositório:
   ```bash
   git clone https://github.com/Artur-88-byte/Entregavel-8.git
   cd Entregavel-8
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   npm run dev
   ```
4. Abra no navegador o endereço local exibido pelo Vite (normalmente http://localhost:5173).

## Build de produção

Execute:

```bash
npm run build
npm run preview
```

Os arquivos otimizados serão gerados na pasta `dist`.

## Deploy

### Vercel
1. Importe este repositório em https://vercel.com/new.
2. Framework Preset: **Vite**.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Clique em Deploy. O arquivo `vercel.json` configura o rewrite para suportar rotas SPA.
6. Atualize o link do deploy no início deste README.

### Netlify
1. Importe o repositório em https://app.netlify.com/.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. O arquivo `public/_redirects` garante o fallback de rotas do React Router.
5. Atualize o link do deploy no início deste README.

## Testes em produção

Após publicar, valide:
- A página inicial abre sem erros.
- A lista de países é carregada pela API.
- A busca e o filtro por região funcionam.
- Um cartão abre a rota `/pais/:code`.
- Atualizar diretamente uma página de detalhes não retorna 404.
- A interface funciona em larguras de desktop e celular.

## Reflexão — documentação e portfólio

Ter um projeto documentado e publicado causa um impacto muito positivo no portfólio de um desenvolvedor, porque demonstra que ele consegue ir além de escrever código: consegue organizar, finalizar, disponibilizar e explicar uma solução. Um projeto acessível permite que recrutadores e outras pessoas testem o resultado, conheçam as tecnologias utilizadas e entendam as decisões tomadas durante o desenvolvimento.

O README é uma das primeiras coisas que um recrutador lê porque funciona como a apresentação do projeto. Ele explica rapidamente qual problema a aplicação resolve, como pode ser acessada, quais ferramentas foram utilizadas e como executar o código. Uma documentação clara transmite organização, cuidado e capacidade de comunicação — habilidades importantes no trabalho em equipe. Além disso, facilita a avaliação técnica sem exigir que a pessoa descubra sozinha como o projeto funciona.

## Créditos

- Dados: [REST Countries](https://restcountries.com/)
- Desenvolvido como projeto final de estudos em desenvolvimento front-end.
