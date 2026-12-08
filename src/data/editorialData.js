export const BRAND = {
  name: 'GCM Imobiliária',
  shortName: 'GCM',
  pillarLine: 'Imóveis | Investimento | Global',
  handle: '@gcm_imobiliaria',
  instagramUrl: 'https://www.instagram.com/gcm_imobiliaria/#',
  email: 'private@gcmimobiliaria.pt',
  phone: '+351 213 482 910',
  whatsappNumber: '351213482910',
  license: 'Licença AMI 19482',
  address: 'Avenida da Liberdade, 240 — 1250-148 Lisboa, Portugal',
};

export const HERO_DATA = {
  eyebrow: 'Imóveis | Investimento | Global · Sede em Lisboa',
  titleLines: ['Arquitetura', 'de exceção,', 'alcance global.'],
  lead: 'Sediada em Lisboa, a GCM Imobiliária liga famílias internacionais, investidores e colecionadores a propriedades singulares em Portugal e nos principais mercados europeus.',
  ctaLabel: 'Explorar Portfólio',
  secondaryLabel: 'Private Desk Lisboa',
  coordinates: '38°43′18″N · 09°08′53″W',
  edition: 'Lisboa · Europa · Acervo 2026',
  image: '/images/project-gallery.jpg',
  imageAlt: 'Residência contemporânea em madeira ripada, aço preto e vidro iluminada ao entardecer',
};

export const ATELIER_DATA = {
  eyebrow: '01 · Sede em Lisboa',
  heading: 'Imóveis, investimento e visão europeia sob o mesmo rigor.',
  paragraphs: [
    'Com sede na Avenida da Liberdade, em Lisboa, a GCM Imobiliária opera segundo o modelo das casas europeias de private real estate, unindo arquitetura contemporânea, património reabilitado e estruturação de investimento transfronteiriço.',
    'Atuamos em Portugal e nos principais eixos europeus, assessorando compradores privados, family offices e capital internacional com discrição absoluta, leitura técnica rigorosa e acesso direto a ativos fora de mercado.',
  ],
  metrics: [
    { value: '€ 480M', label: 'Em ativos sob assessoria' },
    { value: '72%', label: 'Operações privadas off-market' },
    { value: '14 Países', label: 'Rede global de capital' },
  ],
  image: '/images/atelier-detail.jpg',
  imageAlt: 'Escadaria monolítica em pedra clara e argamassa mineral banhada por luz natural atlântica',
  captionLeft: 'Matéria, luz atlântica e rigor europeu',
  captionRight: 'Avenida da Liberdade · Lisboa',
};

export const PROJECTS = [
  {
    id: 'pavilhao-lapa-lisboa',
    index: '01',
    title: 'Palacete Contemporâneo da Lapa',
    location: 'Lapa · Lisboa, Portugal',
    category: 'Residências',
    status: 'Disponível · Off-Market',
    orientation: 'landscape',
    area: '980 m²',
    lot: '1.420 m²',
    suites: '5 Suítes',
    architect: 'Reabilitação Contemporânea 2025',
    price: 'Sob consulta',
    image: '/images/villa-pool.jpg',
    imageAlt: 'Residência contemporânea com forro em madeira nobre, panos de vidro e piscina linear',
    summary:
      'Implantada na colina histórica da Lapa com jardim murado privativo e exposição solar a sul. Reúne estrutura em betão arquitetónico, madeiras certificadas e vãos panorâmicos integrados ao espelho d’água.',
    highlights: [
      'Sala principal com vão livre de 14 metros orientada para o jardim privativo',
      'Garrafeira climatizada em pedra calcária para 1.200 referências',
      'Eficiência energética classe A+ com climatização geotérmica silenciosa',
      'Pavilhão independente de hóspedes e estúdio privado de trabalho',
    ],
  },
  {
    id: 'refugio-comporta-alentejo',
    index: '02',
    title: 'Refúgio Atlântico da Comporta',
    location: 'Comporta · Alentejo, Portugal',
    category: 'Refúgios',
    status: 'Acervo Exclusivo',
    orientation: 'portrait',
    area: '640 m²',
    lot: '3,2 Hectares',
    suites: '5 Suítes',
    architect: 'Ateliê de Arquitetura Atlântica',
    price: 'Sob consulta',
    image: '/images/project-coastal.jpg',
    imageAlt: 'Pavilhão elevado em madeira e vidro panorâmico integrado à paisagem natural costeira',
    summary:
      'Envolto por pinhais mansos e dunas preservadas a minutos do Atlântico, o pavilhão equilibra madeira termotratada, vidro de alta performance térmica e silêncio absoluto.',
    highlights: [
      'Terreno privado de 3,2 hectares com total isolamento visual',
      'Cobertura e brises em madeira natural resistentes à maresia atlântica',
      'Sistema solar autónomo integrado à arquitetura da cobertura',
      'Acesso direto a percursos privados até à linha costeira',
    ],
  },
  {
    id: 'penthouse-liberdade-lisboa',
    index: '03',
    title: 'Penthouse Avenida da Liberdade',
    location: 'Avenida da Liberdade · Lisboa, Portugal',
    category: 'Coberturas',
    status: 'Disponível',
    orientation: 'landscape',
    area: '560 m²',
    lot: 'Terraço Panorâmico',
    suites: '4 Suítes',
    architect: 'Edifício Pombalino Reabilitado',
    price: 'Sob consulta',
    image: '/images/project-jardins.jpg',
    imageAlt: 'Terraço em betão arquitetónico e deck de madeira com vista urbana sobre Lisboa ao crepúsculo',
    summary:
      'Cobertura duplex sobre a artéria mais emblemática de Lisboa, com pórtico em betão aparente, deck em madeira nobre e vistas abertas sobre o Castelo de São Jorge e o estuário do Tejo.',
    highlights: [
      'Acesso por elevador privativo com controlo biométrico nos dois pisos',
      'Terraço lounge com paisagismo mediterrânico e iluminação cénica',
      'Quatro lugares de estacionamento privativos com carregamento elétrico',
      'Isolamento acústico integral de padrão europeu em toda a zona íntima',
    ],
  },
  {
    id: 'galeria-foz-porto',
    index: '04',
    title: 'Galeria Foz do Douro',
    location: 'Foz do Douro · Porto, Portugal',
    category: 'Coberturas',
    status: 'Carteira Privada · Europa',
    orientation: 'landscape',
    area: '740 m²',
    lot: 'Pé-direito Duplo',
    suites: '4 Suítes',
    architect: 'Interiores em Travertino Europeu',
    price: 'Sob consulta',
    image: '/images/services-atelier.jpg',
    imageAlt: 'Sala de pé-direito duplo revestida em mármore travertino, escada escultural e luz natural',
    summary:
      'Apartamento-galeria na primeira linha atlântica da Foz do Douro, integralmente revestido em mármore travertino natural, com escada em balanço e luz museológica pensada para acervos de arte.',
    highlights: [
      'Salão nobre de pé-direito duplo preparado para coleções privadas',
      'Escadaria monolítica em pedra natural com iluminação embutida',
      'Suíte principal de 130 m² com dois closets e casa de banho em mármore',
      'Zona de serviço e cozinha técnica totalmente independentes',
    ],
  },
];

export const SERVICES = [
  {
    id: 'imoveis',
    num: '01',
    title: 'Imóveis de Exceção & Curadoria Privada',
    description:
      'Seleção rigorosa de residências contemporâneas, palacetes reabilitados, penthouses e refúgios costeiros em Lisboa, Cascais, Comporta, Porto e capitais europeias. Filtramos cada ativo pela sua arquitetura, luz e solidez construtiva.',
    deliverables: ['Briefing Privado', 'Auditoria Técnica', 'Carteira Off-Market'],
  },
  {
    id: 'investimento',
    num: '02',
    title: 'Investimento & Estratégia Patrimonial',
    description:
      'Análise de rentabilidade líquida, preservação de capital em moeda forte e estruturação de aquisições residenciais prime ou edifícios de rendimento para investidores privados e family offices europeus.',
    deliverables: ['Análise de Yield', 'Due Diligence', 'Ativos Prime'],
  },
  {
    id: 'global',
    num: '03',
    title: 'Global Desk & Investidores Internacionais',
    description:
      'Acompanhamento integral para compradores não residentes e capital global em Portugal e na União Europeia, articulando bancas jurídicas, fiscalidade internacional, financiamento e formalização notarial.',
    deliverables: ['Cross-Border', 'Enquadramento Fiscal', 'Relocação Executiva'],
  },
  {
    id: 'reabilitacao',
    num: '04',
    title: 'Reabilitação Urbana & Direção Técnica',
    description:
      'Ligação direta a ateliês de arquitetura, engenharias e especialistas em património para transformar imóveis históricos em residências contemporâneas com certificação energética europeia.',
    deliverables: ['Estudo de Viabilidade', 'Curadoria de Ateliês', 'Gestão de Obra'],
  },
];

export const DIFFERENTIALS = [
  {
    num: '01',
    title: 'Modelo Europeu',
    text: 'Operação pautada pela sobriedade, profundidade analítica e padrão de serviço das principais boutiques imobiliárias da Europa.',
  },
  {
    num: '02',
    title: 'Sede em Lisboa, Visão Global',
    text: 'Da Avenida da Liberdade conectamos liquidez internacional e famílias globais aos mercados mais resilientes de Portugal e da Europa.',
  },
  {
    num: '03',
    title: 'Discrição Absoluta',
    text: 'Mais de 70% das nossas transações realizam-se fora de portais públicos, protegendo a privacidade de proprietários e compradores.',
  },
  {
    num: '04',
    title: 'Rigor Arquitetónico & Fiscal',
    text: 'Cada recomendação cruza leitura espacial, qualidade construtiva e enquadramento jurídico-financeiro antes de qualquer compromisso.',
  },
];
