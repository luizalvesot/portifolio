<div align="center">

# ~/luizotavio

**Portfólio e currículo de Luiz Otavio Alves, desenvolvedor fullstack.**

Projetos com prints e vídeos de demonstração, serviços, trajetória e currículo em PDF, em um site rápido, acessível e pré-renderizado.

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=flat-square&logo=nginx&logoColor=white)

<br>

<img src="docs/home.png" alt="Página inicial do portfólio" width="100%">

</div>

---

## Sobre

Este repositório contém o meu site pessoal. Ele reúne os projetos em que trabalhei, cada um com uma página própria contando o contexto, as decisões técnicas e o resultado, além de prints ampliáveis e, quando faz sentido, um vídeo de demonstração.

A ideia foi construir algo simples de manter: **todo o conteúdo fica em um único arquivo** ([`src/data/portfolio.ts`](src/data/portfolio.ts)) e o resto do site só lê esses dados.

<table>
  <tr>
    <td width="68%"><img src="docs/projeto.png" alt="Página de detalhe de um projeto"></td>
    <td width="32%"><img src="docs/mobile.png" alt="Versão mobile da página inicial"></td>
  </tr>
  <tr>
    <td align="center"><sub>Página de detalhe do projeto</sub></td>
    <td align="center"><sub>Layout mobile</sub></td>
  </tr>
</table>

## Destaques

- **Pré-renderização (SSG)**: depois do build, cada rota vira um HTML estático (`/` e `/projetos/<slug>/`). A página chega pronta para o navegador e para os buscadores, e o React assume a navegação em seguida.
- **SEO completo**: título, descrição, Open Graph e Twitter Card por página, dados estruturados em JSON-LD, `sitemap.xml` gerado no build e `robots.txt`.
- **Acessibilidade**: modais com foco preso e restaurado, fechamento pelo `Esc`, navegação por teclado no visualizador de imagens, contraste AA e respeito ao `prefers-reduced-motion`.
- **Galeria em tela cheia**: qualquer print de projeto abre em um lightbox largo, com navegação pelas setas do teclado.
- **Vídeos de demonstração** leves (H.264, sem áudio, com `faststart`), com o print principal como capa e carregamento só quando o visitante dá play.
- **Desempenho**: fontes auto-hospedadas, imagens com dimensões declaradas e carregamento preguiçoso, e um bundle enxuto com apenas React e React Router como dependências.
- **Responsivo** do celular ao monitor ultrawide.

## Stack

| Camada | Tecnologias |
| --- | --- |
| Interface | React 19, TypeScript, Tailwind CSS 4 |
| Rotas | React Router 7 |
| Build | Vite 8, renderização no servidor (`entry-server.tsx`) + script de pré-renderização |
| Qualidade | ESLint 9 com `typescript-eslint` e regras de hooks |
| Entrega | Docker (build em duas etapas) servido por Nginx |

## Estrutura

```
src/
├── data/portfolio.ts     # todo o conteúdo do site: perfil, serviços, projetos
├── pages/                # Home e página de detalhe do projeto
├── components/           # Hero, cards, lightbox, modais, faixa de tecnologias...
├── assets/               # logos, foto e prints/vídeos dos projetos
├── styles/               # tokens de design, fontes e estilos globais
├── seo.ts                # metadados por página e JSON-LD
├── entry-server.tsx      # renderização para a pré-renderização
└── main.tsx              # hidratação no navegador
scripts/prerender.mjs     # gera o HTML de cada rota e o sitemap
public/                   # currículo em PDF, og-image, favicon e fontes
```

## Como rodar

Requisitos: **Node.js 20.19+** (ou 22.12+).

```bash
npm install
npm run dev        # ambiente de desenvolvimento em http://localhost:5173
```

Outros comandos:

```bash
npm run lint       # ESLint
npm run build      # checagem de tipos + build do cliente + SSR + pré-renderização
npm run preview    # serve a pasta dist/ localmente
```

### Com Docker

O [`Dockerfile`](Dockerfile) faz o build em duas etapas: uma imagem Node gera a pasta `dist/` e uma imagem Nginx serve apenas os arquivos estáticos.

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio
```

Em produção, o [`docker-compose.yml`](docker-compose.yml) coloca o site atrás do Traefik, com HTTPS via Let's Encrypt:

```bash
git pull && docker compose up -d --build
```

## Editando o conteúdo

Tudo o que aparece no site está em [`src/data/portfolio.ts`](src/data/portfolio.ts):

- `profile`: nome, cidade, links e foto
- `site`: URL, título e descrição usados no SEO
- `hero`, `services`, `about` e `contact`
- `stack`: a faixa de tecnologias
- `projects`: a lista de projetos

Para adicionar um projeto, basta incluir um item em `projects`. A página `/projetos/<slug>/`, o card na home e a entrada no sitemap são criados automaticamente no próximo build.

```ts
{
  slug: 'meu-projeto',
  title: 'Meu Projeto',
  year: '2026',
  type: 'Freelance',
  description: 'Resumo de uma ou duas linhas.',
  role: 'Fullstack',
  tags: ['Laravel', 'React'],
  image: { src: printPrincipal, alt: '...', width: 1440, height: 900 },
  gallery: [{ src: print2, alt: '...' }],   // miniaturas da página de detalhe
  video: demo,                               // opcional
  links: { github: 'https://github.com/...', demo: 'https://...' },
  duration: '2 meses',
  status: 'Em produção',
  context: 'Qual era o problema e para quem.',
  whatIDid: ['Decisão técnica e o porquê', '...'],
  result: 'O impacto concreto.',
}
```

Os prints ficam em `src/assets/projects/` (recomendado: 1440×900).

## Contato

- **LinkedIn**: [luiz-otavio-alves](https://linkedin.com/in/luiz-otavio-alves-62098614a/)
- **GitHub**: [@luizalvesot](https://github.com/luizalvesot)

<div align="center">
<sub>Feito com React, TypeScript e café ☕</sub>
</div>
