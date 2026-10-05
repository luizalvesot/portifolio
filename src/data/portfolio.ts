// Todo o conteúdo editável do site fica aqui.
// Os cards da home, o projeto destaque e as páginas /projetos/:slug são gerados a partir de `projects`.
// Itens marcados com TODO ainda são placeholders do design.

import phpLogo from '../assets/logos/php.svg'
import laravelLogo from '../assets/logos/laravel.svg'
import javascriptLogo from '../assets/logos/javascript.svg'
import typescriptLogo from '../assets/logos/typescript.svg'
import reactLogo from '../assets/logos/react.svg'
import nodeLogo from '../assets/logos/nodedotjs.svg'
import mysqlLogo from '../assets/logos/mysql.svg'
import postgresLogo from '../assets/logos/postgresql.svg'
import dockerLogo from '../assets/logos/docker.svg'
import linuxLogo from '../assets/logos/linux.svg'
import asteriskLogo from '../assets/logos/asterisk.svg'
import gitLogo from '../assets/logos/git.svg'
import photoSmall from '../assets/photo/luiz-otavio-96.webp'
import photoLarge from '../assets/photo/luiz-otavio-467.webp'

export type Link = { label: string; href: string }

export type Tech = {
  name: string
  /** URL do SVG monocromático. Sem logo = ícone de brilho (IA Generativa). */
  logo?: string
}

export type Service = { title: string; description: string }

export type Project = {
  slug: string
  title: string
  year: string
  /** Ex.: "público", "interno", "freelance" */
  type: string
  featured?: boolean
  description: string
  role: string
  tags: string[]
  /** Print principal (card e destaque). Sem imagem = placeholder do design. */
  image?: { src: string; alt: string; width: number; height: number }
  /** Vídeo de demonstração da página de detalhe. */
  video?: string
  /** Prints extras da página de detalhe. */
  gallery?: { src: string; alt: string }[]
  links: { github?: string; demo?: string }
  duration: string
  status: string
  context: string
  whatIDid: string[]
  result: string
}

export const site = {
  url: 'https://alvesluizotavio.tec.br',
  title: 'Luiz Otavio Alves · Desenvolvedor fullstack',
  description:
    'Desenvolvedor fullstack que também entende o servidor onde o código roda. Laravel, React, Node.js, APIs, Asterisk, Docker e Linux. Botelhos, MG.',
  ogImage: '/og-image.jpg',
  resume: {
    href: '/curriculo-luiz-otavio.pdf',
    fileName: 'curriculo.pdf',
    size: '170 KB',
  },
  /** Aparece no agora.md e no rodapé ("último commit"). */
  updatedAt: 'set 2026',
  year: '2026',
}

export const profile = {
  name: 'Luiz Otavio Alves',
  jobTitle: 'Desenvolvedor Fullstack',
  location: 'Botelhos, MG',
  workModes: 'remoto - híbrido - presencial',
  email: 'luizotavio.alves18@gmail.com',
  // Usados no JSON-LD (SEO)
  address: { locality: 'Botelhos', region: 'MG', country: 'BR' },
  worksFor: 'Easytec Brasil',
  alumniOf: 'PUC Minas',
  photo: {
    small: photoSmall,
    large: photoLarge,
    alt: 'Foto de Luiz Otavio Alves',
  },
  links: {
    github: 'https://github.com/luizalvesot',
    linkedin: 'https://linkedin.com/in/luiz-otavio-alves-62098614a/',
    whatsapp: 'https://wa.me/5535998989520',
  },
}

export const hero = {
  // "fullstack" é destacado na cor primária
  tagline: { before: 'Desenvolvedor ', highlight: 'fullstack', after: ' que também entende o servidor onde o código roda.' },
  now: [
    'Único dev do departamento na Easytec Brasil, do requisito ao deploy',
    'Pós em Análise e Desenvolvimento de Sistemas na PUC Minas',
    'Aplicando IA generativa em atendimento e telefonia',
  ],
}

export const stack: Tech[] = [
  { name: 'PHP', logo: phpLogo },
  { name: 'Laravel', logo: laravelLogo },
  { name: 'JavaScript', logo: javascriptLogo },
  { name: 'TypeScript', logo: typescriptLogo },
  { name: 'React', logo: reactLogo },
  { name: 'Node.js', logo: nodeLogo },
  { name: 'MySQL', logo: mysqlLogo },
  { name: 'PostgreSQL', logo: postgresLogo },
  { name: 'Docker', logo: dockerLogo },
  { name: 'Linux', logo: linuxLogo },
  { name: 'Asterisk', logo: asteriskLogo },
  { name: 'Git', logo: gitLogo },
  { name: 'IA Generativa' },
]

export const services = {
  title: 'Como posso ajudar?',
  intro:
    'Trabalho com prazer e satisfação, principalmente quando posso oferecer a solução de um problema através de um software ou automação. Meu foco é fazer sistemas conversarem entre si, melhorando a experiência de quem usa no dia a dia.',
  items: [
    {
      title: 'Aplicações web',
      description: 'Front-end, back-end e banco de dados com Laravel, React e Node.js, com deploy e manutenção.',
    },
    {
      title: 'APIs e integrações',
      description:
        'Conecto sistemas, ERPs e serviços externos via REST para reduzir trabalhos manuais repetitivos e agregar valor em nossa ferramenta.',
    },
    {
      title: 'Automação, telefonia e IA',
      description: 'Fluxos com Asterisk, N8N, rotinas em Linux e IA generativa aplicada ao atendimento.',
    },
  ] satisfies Service[],
  recruiter: { label: 'recrutador?', text: 'Quero levar essa autonomia para um time maior.', cta: 'Currículo' },
  client: {
    label: 'tem um projeto?',
    text: 'Me conte a ideia. Respondo com escopo, prazo e orçamento.',
    cta: 'Orçamento',
  },
}

export const about = {
  title: ['Do cabo de rede', 'ao componente React.'],
  paragraphs: [
    'Comecei pela infraestrutura e fui para o desenvolvimento. Por isso, quando construo um sistema, penso também em onde ele vai rodar, como vai se integrar e quem vai dar suporte depois.',
    'Hoje cuido sozinho de todo o desenvolvimento do meu departamento. O próximo passo é somar isso a um time estruturado e produtos em escala, oferecendo o que tenho de bagagem e absorvendo mais conhecimento.',
  ],
  facts: [
    { label: 'atualmente', value: 'Desenvolvedor Fullstack na Easytec Brasil' },
    { label: 'formação', value: 'Ciência da Computação - PUC Minas' },
    { label: 'estudando', value: 'Pós em Análise e Desenv. de Sistemas - PUC Minas' },
    { label: 'experiência', value: '7 anos entre infra e desenvolvimento' },
  ],
}

export const contact = {
  title: { before: 'Qual o próximo problema a ', highlight: 'resolver?' },
}

export const projects: Project[] = [
  {
    slug: 'personal-finance',
    title: 'Personal Finance',
    year: '2026',
    type: 'público',
    featured: true,
    description:
      'Sistema web feito em React e NodeJs para gerir as finanças pessoais de um usuário de forma confiável e robusta.',
    role: 'Fullstack - do levantamento ao deploy',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    links: {
      github: profile.links.github, // TODO: link do repositório
      demo: 'https://personalfinance.tec.br',
    },
    duration: '[X meses]', // TODO
    status: '[Em produção]', // TODO
    context: '[Qual era o problema, quem sofria com ele e como era feito antes.]', // TODO
    whatIDid: ['[Decisão técnica 1 e o porquê]', '[Decisão técnica 2 e o porquê]', '[Desafio resolvido]'], // TODO
    result: '[Impacto concreto: tempo economizado, usuários, erros evitados.]', // TODO
  },
  {
    slug: 'projeto-2', // TODO
    title: '[Projeto 2]',
    year: '[ANO]',
    type: '[Interno / Freelance]',
    description: '[O que é e para quem, em uma linha.]',
    role: '[Fullstack]',
    tags: ['React', 'Node.js'],
    links: { github: profile.links.github },
    duration: '[X meses]',
    status: '[Em produção]',
    context: '[Qual era o problema, quem sofria com ele e como era feito antes.]',
    whatIDid: ['[Decisão técnica 1 e o porquê]', '[Decisão técnica 2 e o porquê]', '[Desafio resolvido]'],
    result: '[Impacto concreto: tempo economizado, usuários, erros evitados.]',
  },
  {
    slug: 'projeto-3', // TODO
    title: '[Projeto 3]',
    year: '[ANO]',
    type: '[Interno / Freelance]',
    description: '[O que é e para quem, em uma linha.]',
    role: '[Fullstack]',
    tags: ['APIs REST', 'IA Generativa'],
    links: { github: profile.links.github },
    duration: '[X meses]',
    status: '[Em produção]',
    context: '[Qual era o problema, quem sofria com ele e como era feito antes.]',
    whatIDid: ['[Decisão técnica 1 e o porquê]', '[Decisão técnica 2 e o porquê]', '[Desafio resolvido]'],
    result: '[Impacto concreto: tempo economizado, usuários, erros evitados.]',
  },
  {
    slug: 'projeto-4', // TODO
    title: '[Projeto 4]',
    year: '[ANO]',
    type: '[Interno / Freelance]',
    description: '[O que é e para quem, em uma linha.]',
    role: '[Fullstack]',
    tags: ['Docker', 'Linux'],
    links: { github: profile.links.github },
    duration: '[X meses]',
    status: '[Em produção]',
    context: '[Qual era o problema, quem sofria com ele e como era feito antes.]',
    whatIDid: ['[Decisão técnica 1 e o porquê]', '[Decisão técnica 2 e o porquê]', '[Desafio resolvido]'],
    result: '[Impacto concreto: tempo economizado, usuários, erros evitados.]',
  },
]

export const featuredProject = projects.find((p) => p.featured) ?? projects[0]
export const otherProjects = projects.filter((p) => p !== featuredProject)

/** URL da página do projeto. Com barra final: é o arquivo gerado no pré-render (projetos/<slug>/index.html). */
export const projectPath = (slug: string) => `/projetos/${slug}/`
