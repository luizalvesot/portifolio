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
import pfDashboard from '../assets/projects/pf-1-dashboard.png'
import pfTransactions from '../assets/projects/pf-2-transacoes.png'
import pfBudgets from '../assets/projects/pf-3-orcamentos.png'
import pfReports from '../assets/projects/pf-4-relatorios.png'
import pfDemo from '../assets/projects/pf-demo.mp4'
import stOverview from '../assets/projects/st-1-visao-geral.png'
import stServices from '../assets/projects/st-2-servicos.png'
import stDetail from '../assets/projects/st-3-detalhe.png'
import stIncidents from '../assets/projects/st-4-incidentes.png'
import pmSales from '../assets/projects/pm-1-vendas.png'
import pmProducts from '../assets/projects/pm-2-produtos.png'
import pmCredit from '../assets/projects/pm-3-clientes.png'
import pmListing from '../assets/projects/pm-4-listagem.png'
import pmDemo from '../assets/projects/pm-demo.mp4'
import dcDashboard from '../assets/projects/dc-1-dashboard.png'
import dcCampaigns from '../assets/projects/dc-2-campanhas.png'
import dcCalls from '../assets/projects/dc-3-chamadas.png'
import dcContacts from '../assets/projects/dc-4-contatos.png'
import dcDemo from '../assets/projects/dc-demo.mp4'

export type Link = { label: string; href: string }

export type Tech = {
  name: string
  /** URL do SVG monocromático. Sem logo = ícone de brilho (IA Generativa). */
  logo?: string
}

export type Service = { title: string; description: string }

export type ProjectImageItem = { src: string; alt: string }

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
  gallery?: ProjectImageItem[]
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
  updatedAt: 'nov 2026',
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
      'Aplicação web de finanças pessoais: contas, cartões de crédito, orçamentos, metas e relatórios em um só lugar.',
    role: 'Fullstack - do levantamento ao deploy',
    tags: ['React', 'TypeScript', 'Laravel', 'PostgreSQL', 'Docker'],
    image: {
      src: pfDashboard,
      alt: 'Dashboard do Personal Finance com saldo disponível, receitas e despesas do mês e gráfico de evolução',
      width: 1440,
      height: 900,
    },
    video: pfDemo,
    gallery: [
      { src: pfTransactions, alt: 'Lista de transações do mês com categorias coloridas, contas e cartões' },
      { src: pfBudgets, alt: 'Orçamentos por categoria com barras de progresso do gasto no mês' },
      { src: pfReports, alt: 'Relatórios de gastos por categoria, evolução do patrimônio e comparação entre meses' },
    ],
    links: {
      github: profile.links.github, // TODO: link do repositório
      demo: 'https://personalfinance.tec.br',
    },
    duration: '3 meses', // TODO: confirmar
    status: 'Em produção',
    context:
      'Planilhas e apps genéricos não tratam bem o cartão de crédito: a compra entra como gasto no dia, mas o dinheiro só sai da conta quando a fatura vence. O resultado é um saldo que não bate com a realidade e parcelas que somem do radar.',
    whatIDid: [
      'API REST em Laravel com Sanctum, Policies em todos os recursos e testes cobrindo o isolamento de dados entre usuários',
      'Saldo sempre calculado a partir das transações, nunca persistido, para não haver divergência entre conta e histórico',
      'Ciclo de fatura por cartão (fechamento, vencimento, parcelas e pagamento), separando o saldo bruto do que já está comprometido',
      'Front-end em React + TypeScript com dashboard, orçamentos, metas, recorrentes, exportação CSV e tema claro/escuro',
      'Autenticação em dois fatores, verificação de e-mail e exclusão de conta, com deploy em Docker atrás do Traefik',
    ],
    result:
      'Sistema em produção em personalfinance.tec.br, com conta de demonstração. O "saldo disponível" já desconta as faturas em aberto, então o número exibido é o que realmente pode ser gasto.',
  },
  {
    slug: 'discador',
    title: 'Discador',
    year: '2026',
    type: 'Easytec Brasil',
    description:
      'Plataforma web integrada ao Asterisk para criar e gerenciar campanhas de disparo de chamadas com áudios em lote. Pode ser usada para fins comerciais, cobranças e comunicados.',
    role: 'Fullstack - da plataforma web à integração com o PABX',
    tags: ['Laravel', 'Livewire', 'Bootstrap', 'API REST', 'Asterisk', 'Linux'],
    image: {
      src: dcDashboard,
      alt: 'Dashboard do Discador com total de chamadas, taxa de atendimento, AMD humano, duração média e gráficos de chamadas por dia, status e tentativas',
      width: 1440,
      height: 900,
    },
    gallery: [
      { src: dcCampaigns, alt: 'Lista de campanhas com status pendente, em andamento, pausada e finalizada, período e quantidade de contatos' },
      { src: dcCalls, alt: 'Lista de chamadas com campanha, contato, destino, detecção humano ou máquina, fila, agente, duração e status em tempo real' },
      { src: dcContacts, alt: 'Modal de contatos de uma campanha com importação por CSV, status de cada número, detecção e quantidade de tentativas' },
    ],
    video: dcDemo,
    // Código privado: sem link para o GitHub
    links: { demo: 'https://discador.easytecbrasil.com.br' },
    duration: '4 meses',
    status: 'Em produção',
    context:
      'Cobranças e campanhas de divulgação eram feitas à mão: alguém pegava a lista de contatos e ligava para cada número, um por um. O processo tomava muito tempo, exigia uma equipe grande só para discar e boa parte das ligações caía em caixa postal ou não era atendida.',
    whatIDid: [
      'Plataforma web em Laravel para montar campanhas: importação de contatos por CSV, período de execução, áudio personalizado, número de tentativas e blacklist',
      'Integração via API com o PABX Asterisk, incluindo a parte do PABX: uma rotina no crontab verifica as campanhas ativas e dispara as chamadas pendentes',
      'Detecção de atendimento humano ou máquina (AMD), para tocar o áudio só para pessoas e tentar de novo os números que não atenderam',
      'Modo fila: quando a chamada é atendida por uma pessoa, ela é transferida para um agente disponível continuar o atendimento',
      'Dashboard com chamadas por dia, taxa de atendimento, status e tentativas, e lista de chamadas com status em tempo real',
    ],
    result:
      'O volume de ligações cresceu sem precisar de mais gente discando. Cobranças, lembretes e divulgações saem com áudios personalizados, e a equipe só entra na conversa quando há uma pessoa do outro lado da linha.',
  },
  {
    slug: 'padaria-manager',
    title: 'Padaria Manager',
    year: '2024',
    type: 'Freelance',
    description:
      'Sistema web para gerenciar padarias e mercearias de pequeno porte, com cadastro e gestão de produtos, fornecedores, clientes, vendas fiadas e mais.',
    role: 'Fullstack - levantamento de requisitos e implementação',
    tags: ['Laravel', 'Bootstrap', 'Vite'],
    image: {
      src: pmSales,
      alt: 'Tela de vendas (PDV) com busca de produto, leitura de código de barras, opção de venda fiado e carrinho com totais',
      width: 1440,
      height: 900,
    },
    gallery: [
      { src: pmProducts, alt: 'Listagem de produtos com filtros por categoria, fornecedor e status, estoque, custo e preço de venda' },
      { src: pmCredit, alt: 'Listagem de vendas filtrada por "devedor", mostrando as vendas fiadas em aberto' },
      { src: pmListing, alt: 'Listagem de vendas com os totais do período e os cards de cada venda' },
    ],
    video: pmDemo,
    // Sem demo pública: o vídeo e o código mostram o sistema
    links: { github: 'https://github.com/luizalvesot/padaria_manager' },
    duration: '3 meses e meio',
    status: 'Em produção',
    context:
      'Uma padaria pequena do meu bairro controlava tudo em notinhas de papel: as vendas do dia, o estoque e, principalmente, o fiado dos clientes. A dona queria parar de depender das anotações, que se perdiam e não mostravam quanto cada cliente devia nem o que estava acabando na prateleira.',
    whatIDid: [
      'Levantei com a dona como funcionava a rotina da padaria e transformei isso nos requisitos do sistema',
      'Tela de vendas (PDV) com busca de produto e leitura de código de barras, para registrar uma venda em poucos segundos',
      'Impressão de comprovante em impressora térmica com a biblioteca mike42/escpos-php, para o cliente do fiado assinar',
      'Controle de vendas fiadas, com filtro de devedores e valor a receber de cada cliente',
      'Cadastros de produtos, categorias, medidas, clientes e fornecedores, com relatórios em PDF',
    ],
    result:
      'As notinhas de papel saíram de cena. Hoje a padaria registra cada venda pelo código de barras, sabe na hora quem deve e quanto, e o fiado tem comprovante impresso e assinado pelo cliente.',
  },
  {
    slug: 'painel-de-status',
    title: 'Painel de Status da Easytec Brasil',
    year: '[ANO]', // TODO
    type: 'Easytec Brasil',
    description:
      'Plataforma pública, acessada pelo site, para o cliente acompanhar e consultar o status dos serviços prestados pela empresa. Também oferece uma API consultada pelas plataformas de telefonia e de mensagens.',
    role: 'Fullstack - planejamento, implementação e coleta de feedbacks',
    tags: ['Node.js', 'React', 'PostgreSQL', 'API REST', 'Docker'],
    // Sem vídeo (decisão do autor): na página de detalhe ficam só as miniaturas
    image: {
      src: stOverview,
      alt: 'Página pública de status com o banner "Todos os sistemas operacionais", busca e grupos de serviços',
      width: 1440,
      height: 900,
    },
    gallery: [
      { src: stServices, alt: 'Grade de serviços por grupo, cada um com a barra de disponibilidade dos últimos 60 dias' },
      { src: stDetail, alt: 'Busca filtrando um serviço, com os dias de indisponibilidade destacados em vermelho na barra' },
      { src: stIncidents, alt: 'Legenda dos status e histórico de incidentes resolvidos dos últimos 60 dias' },
    ],
    // Código privado: sem link para o GitHub
    links: { demo: 'https://status.easytecbrasil.com.br' },
    duration: '1 semana (com Claude Code)',
    status: 'Em produção',
    context:
      'Antes, quando havia instabilidade em algum serviço, o cliente precisava ligar para o suporte só para confirmar se existia uma interrupção e se ele era afetado. Cada contato desses virava uma chamada e tomava tempo dos operadores, que precisavam analisar o caso antes de responder. Com o painel, os operadores registram a anormalidade assim que ela é identificada e o cliente consulta tudo pelo site. O PABX e a plataforma de atendimento também consultam o painel: quando um cliente entra em contato, ele já é avisado se alguma interrupção em andamento o afeta.',
    whatIDid: [
      'Página pública com 14 serviços em 4 grupos (Telefonia, APIs de Integração, Numeração e Plataformas), cada um com a barra de disponibilidade dos últimos 60 dias',
      'Busca instantânea de serviço, histórico de incidentes e seções de incidentes ativos e manutenções programadas, exibidas só quando existem',
      'API REST consultada pelo PABX e pela plataforma de atendimento, que avisam o cliente, já no início do contato, se uma interrupção o afeta',
      'Painel de gerenciamento da API, dos estados dos serviços, dos incidentes e das manutenções. Ele não é exibido aqui por questões éticas',
    ],
    result:
      'Menos chamadas ao suporte só para confirmar instabilidades: o cliente consulta o status sozinho ou já é avisado ao entrar em contato, e os operadores ficam livres para os atendimentos que realmente precisam deles.',
  },
]

export const featuredProject = projects.find((p) => p.featured) ?? projects[0]
export const otherProjects = projects.filter((p) => p !== featuredProject)

/** Print principal + galeria, na ordem em que aparecem no lightbox. */
export const projectImages = (project: Project): ProjectImageItem[] => [
  ...(project.image ? [project.image] : []),
  ...(project.gallery ?? []),
]

/** URL da página do projeto. Com barra final: é o arquivo gerado no pré-render (projetos/<slug>/index.html). */
export const projectPath = (slug: string) => `/projetos/${slug}/`
