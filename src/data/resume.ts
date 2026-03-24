// Todos os seus dados ficam aqui.
// Quando quiser atualizar algo, é só mexer neste arquivo.

export const profile = {
  name: 'Luiz Otavio Alves',
  title: 'Analista Desenvolvedor de Sistemas',
  location: 'Botelhos, MG — Brasil',
  email: 'luizotavio.alves18@gmail.com',
  phone: '(35) 99898-9520',
  linkedin: 'https://linkedin.com/in/luiz-otavio-alves-62098614a/',
  github: 'https://github.com/', // adicione seu GitHub aqui
  bio: 'Desenvolvedor com background em infraestrutura. Especializado em integrações com Asterisk, APIs REST e automação de processos com PHP e Laravel.',
}

export const skills = {
  // "highlight: true" = aparece com destaque azul na barra de skills
  languages: [
    { name: 'PHP', highlight: true },
    { name: 'JavaScript', highlight: true },
    { name: 'TypeScript', highlight: true },
    { name: 'Java', highlight: false },
    { name: 'C#', highlight: false },
  ],
  frameworks: [
    { name: 'Laravel', highlight: true },
    { name: 'React', highlight: true },
    { name: 'Node.js', highlight: true },
    { name: 'Vue', highlight: false },
    { name: 'Express', highlight: false },
    { name: 'Bootstrap', highlight: false },
  ],
  databases: [
    { name: 'MySQL', highlight: false },
    { name: 'PostgreSQL', highlight: false },
    { name: 'MongoDB', highlight: false },
  ],
  tools: [
    { name: 'Docker', highlight: false },
    { name: 'Git', highlight: false },
    { name: 'APIs REST', highlight: false },
    { name: 'Asterisk', highlight: false },
    { name: 'IA Generativa', highlight: false },
  ],
}

// Array de objetos — cada objeto é uma entrada na timeline
export const experience = [
  {
    id: 1,
    company: 'Easytec Brasil',
    role: 'Analista desenvolvedor de sistemas',
    period: 'jun 2022 — presente',
    current: true, // usado para destacar visualmente
    description:
      'Desenvolvimento de aplicações customizadas integradas ao Asterisk com PHP, Laravel e APIs REST para automação de fluxos de ligações e processos de clientes.',
    techs: ['PHP', 'Laravel', 'JavaScript', 'Asterisk', 'APIs REST'],
  },
  {
    id: 2,
    company: 'Outcenter (Atual Alares)',
    role: 'Técnico de informática',
    period: 'dez 2019 — jun 2022',
    current: false,
    description:
      'Manutenção de infraestrutura de redes e servidores, suporte interno, telefonia e câmeras. Ferramentas: Windows Server, Linux, MikroTik, switches e servidores Dell.',
    techs: ['Linux', 'Windows Server', 'MikroTik', 'Virtualização'],
  },
  {
    id: 3,
    company: 'Outcenter',
    role: 'Monitor de suporte e sistemas',
    period: 'nov 2018 — dez 2019',
    current: false,
    description:
      'Monitoramento de redes com Zabbix, configurações em switches Huawei, rádios Céragon, Ubiquiti e roteadores MikroTik.',
    techs: ['Zabbix', 'Huawei', 'MikroTik', 'Ubiquiti'],
  },
  {
    id: 4,
    company: 'Outcenter',
    role: 'Operador de suporte técnico',
    period: 'nov 2016 — nov 2018',
    current: false,
    description:
      'Suporte a clientes por telefone e plataformas digitais para resolução de problemas de internet.',
    techs: ['MikroTik', 'Ubiquiti'],
  },
]

export const education = [
  {
    id: 1,
    degree: 'Pós-graduação Lato Sensu em Análise e Desenvolvimento de Sistemas',
    institution: 'PUC Minas',
    period: 'Em andamento',
    current: true,
  },
  {
    id: 2,
    degree: 'Bacharelado em Ciência da Computação',
    institution: 'PUC Minas',
    period: 'Concluído em dez 2022',
    current: false,
  },
]

// Seus projetos — adicione mais conforme for documentando
export const projects = [
  {
    id: 1,
    title: 'Dashboard Asterisk',
    description:
      'Painel de análise de ligações em tempo real integrado à central Asterisk via AMI e APIs REST.',
    techs: ['PHP', 'Laravel', 'Asterisk', 'Vue'],
    status: 'em breve', // 'online' | 'em breve' | 'wip'
    url: null,
    github: null,
  },
  {
    id: 2,
    title: 'Portfólio pessoal',
    description:
      'Este site — Vite + React + TypeScript + Tailwind, deploy via Docker e Traefik com CI/CD no GitHub Actions.',
    techs: ['React', 'TypeScript', 'Docker', 'Tailwind'],
    status: 'online',
    url: null,
    github: null,
  },
]

// Tipo exportado — pode ser importado em qualquer componente que use posts
export type BlogPost = {
  id: number
  title: string
  date: string
  slug: string
}

export const blogPosts: BlogPost[] = [
  // Adicione seus artigos aqui quando escrever
  // { id: 1, title: 'Integrando Asterisk AMI com Laravel', date: '2025-03-01', slug: 'asterisk-ami-laravel' },
]