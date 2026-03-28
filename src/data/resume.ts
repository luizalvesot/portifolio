// Todos os seus dados ficam aqui.
// Quando quiser atualizar algo, é só mexer neste arquivo.

export const profile = {
  name: 'Luiz Otavio Alves',
  title: 'Desenvolvedor de Sistemas',
  location: 'Botelhos, MG — Brasil',
  email: 'luizotavio.alves18@gmail.com',
  phone: '(35) 99898-9520',
  linkedin: 'https://linkedin.com/in/luiz-otavio-alves-62098614a/',
  github: 'https://github.com/luizalvesot',
  bio: 'Desenvolvedor fullstack com background em infraestrutura — acredito ser uma combinação que me dá uma visão mais completa na hora de construir e integrar sistemas. Trabalho principalmente com PHP, Laravel, Node.js e APIs REST, com experiência em automações via Asterisk, ambientes Linux e inteligência artificial mais recentemente. Formado em Ciência da Computação pela PUC Minas, onde atualmente curso pós-graduação em Análise e Desenvolvimento de Sistemas. Sempre em busca do próximo problema para resolver e facilitar a vida de alguém.',
}

export const skills = {
  // "highlight: true" = aparece com destaque azul na barra de skills
  languages: [
    { name: 'PHP', highlight: true },
    { name: 'JavaScript', highlight: true },
    { name: 'TypeScript', highlight: false },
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
    { name: 'Tailwind', highlight: false },
  ],
  databases: [
    { name: 'MySQL', highlight: true },
    { name: 'PostgreSQL', highlight: false },
    { name: 'MongoDB', highlight: false },
  ],
  tools: [
    { name: 'Docker', highlight: true },
    { name: 'Git', highlight: true },
    { name: 'APIs REST', highlight: true },
    { name: 'Asterisk', highlight: true },
    { name: 'IA Generativa', highlight: true },
    { name: 'Linux', highlight: true },
    { name: 'Grafana', highlight: false },
  ],
}

// Array de objetos — cada objeto é uma entrada na timeline
export const experience = [
  {
    id: 1,
    company: 'Easytec Brasil',
    role: 'Analista desenvolvedor de sistemas',
    period: 'junho de 2022 — presente',
    current: true, // usado para destacar visualmente
    description:
      'Desenvolvimento de aplicações customizadas integradas ao Asterisk com PHP, Laravel e APIs REST para automação de fluxos de ligações e processos de clientes.',
    techs: ['PHP', 'Laravel', 'JavaScript', 'Asterisk', 'APIs REST'],
  },
  {
    id: 2,
    company: 'Outcenter (Atual Alares)',
    role: 'Técnico de informática',
    period: 'dezembro de 2019 — junho de 2022',
    current: false,
    description:
      'Manutenção de infraestrutura de redes e servidores, suporte interno, telefonia e câmeras. Ferramentas: Windows Server, Linux, MikroTik, switches e servidores Dell.',
    techs: ['Linux', 'Windows Server', 'MikroTik', 'Virtualização'],
  },
  {
    id: 3,
    company: 'Outcenter',
    role: 'Monitor de suporte e sistemas',
    period: 'novembro de 2018 — dezembro de 2019',
    current: false,
    description:
      'Monitoramento de redes com Zabbix, configurações em switches Huawei, rádios Céragon, Ubiquiti e roteadores MikroTik.',
    techs: ['Zabbix', 'Huawei', 'MikroTik', 'Ubiquiti'],
  },
  {
    id: 4,
    company: 'Outcenter',
    role: 'Operador de suporte técnico',
    period: 'novembro de 2016 — novembro de 2018',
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
    period: 'Concluído em dezembro de 2022',
    current: false,
  },
]

// Seus projetos — adicione mais conforme for documentando
export const projects = [
  {
    id: 1,
    title: 'Central de serviços',
    description:
      'Um sistema web intuitivo e clean para eletricistas gerenciarem seus clientes, ordens de serviço e gerar ordem em PDF.',
    techs: ['PHP', 'Laravel', 'Bootstrap', 'Dompdf'],
    status: 'online', // 'online' | 'em breve' | 'wip'
    url: null,
    github: 'https://github.com/luizalvesot/central_servicos',
  },
  {
    id: 2,
    title: 'Padaria Manager',
    description:
      'Sistema de gerenciamento de vendas e estoque desenvolvido para padarias de pequeno porte. Ele oferece uma solução completa para controlar clientes, fornecedores, produtos, vendas (fiado e à vista), proporcionando uma facilidade na gestão das vendas.',
    techs: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'Livewire', 'Bootstrap'],
    status: 'online',
    url: null,
    github: "https://github.com/luizalvesot/padaria_manager",
  },
  {
    id: 3,
    title: 'Dashboard Asterisk',
    description:
      'Painel de análise de ligações em tempo real integrado à central Asterisk via AMI e APIs REST.',
    techs: ['PHP', 'Laravel', 'Asterisk', 'Vue'],
    status: 'em breve', // 'online' | 'em breve' | 'wip'
    url: null,
    github: null,
  },
  {
    id: 4,
    title: 'Portfólio pessoal',
    description:
      'Este site — Vite + React + TypeScript + Tailwind, deploy via Docker e Traefik com CI/CD no GitHub Actions.',
    techs: ['React', 'TypeScript', 'Docker', 'Tailwind'],
    status: 'em breve',
    url: null,
    github: null,
  },
  {
    id: 5,
    title: 'Sistema de Gestão de Chamados',
    description:
      'Aplicação web para gerenciamento de tickets de suporte técnico com integração ao Asterisk para notificações automáticas.',
    techs: ['Laravel', 'MySQL', 'JavaScript', 'Asterisk'],
    status: 'em breve',
    url: null,
    github: null,
  },
  {
    id: 6,
    title: 'API de Monitoramento de Redes',
    description:
      'API REST para monitoramento de dispositivos de rede com alertas em tempo real e dashboards integrados.',
    techs: ['Node.js', 'Express', 'MongoDB', 'Grafana'],
    status: 'em breve',
    url: null,
    github: null,
  },
  {
    id: 7,
    title: 'Aplicativo Mobile de Controle de Estoque',
    description:
      'App React Native para controle de inventário com sincronização em tempo real e relatórios detalhados.',
    techs: ['React Native', 'Firebase', 'TypeScript', 'Node.js'],
    status: 'em breve',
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