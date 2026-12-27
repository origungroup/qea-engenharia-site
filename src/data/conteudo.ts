/** Textos da página: base da Pilon, revisados em 26/12/2026 com aprovação do responsável pelo site.
 *  Os originais estão no documento "Textos do site QEA", no Drive. */
export const primeiraDobra = {
  chapeu: 'Execução e gerenciamento de obras',
  trabalho: 'Conheça nosso trabalho',
  /** Mesma ordem de `servicos`: cada card abre o serviço correspondente. */
  tipos: [
    { titulo: 'Apartamentos', texto: 'Reforma completa' },
    { titulo: 'Casas', texto: 'Construção' },
    { titulo: 'Gerenciamento', texto: 'Até a conclusão' },
    { titulo: 'Comercial', texto: 'Lojas e espaços' },
  ],
  subtitulo:
    'A QEA executa e gerencia reformas e construções residenciais de alto padrão no Rio de Janeiro, a partir do projeto assinado pelo arquiteto. Em São Paulo, atua com arquitetos parceiros.',
};

/** Posicionamento da marca, logo abaixo da primeira dobra. Uma foto por obra. */
export const posicionamento = {
  texto: [
    'Da sala aberta para o mar no Oceana Golf à residência Art Life, no Recreio, as obras da QEA têm em comum a presença de quem responde por elas: dois engenheiros sócios, com escritório próprio na Barra da Tijuca.',
    'O projeto é do arquiteto. Torná-lo real, com fidelidade, é o compromisso da QEA em apartamentos, casas e espaços comerciais.',
  ],
  fotos: [
    { foto: 'art-life/15', obra: 'Art Life', alt: 'Passarela entre a pele de vidro e os brises de madeira da residência Art Life' },
    { foto: 'oceana-golf/04', obra: 'Oceana Golf', alt: 'Mesa de jantar do Oceana Golf com a varanda e o mar ao fundo', credito: 'Projeto: Patricia Braga, arquiteta' },
    { foto: 'perola-esmalteria/08', obra: 'Pérola Esmalteria', alt: 'Poltrona rosa diante de arco iluminado na Pérola Esmalteria' },
    { foto: 'alphaville-marica/03', obra: 'Alphaville Maricá', alt: 'Cozinha com bancada de madeira e banquetas claras em Alphaville Maricá' },
    { foto: 'bluma/04', obra: 'Bluma', alt: 'Mesa clara sob vigas de madeira escura na Bluma' },
    { foto: 'barra-da-tijuca/02', obra: 'Apartamento na Barra da Tijuca', alt: 'Sala com piso de madeira aberta para a varanda na Barra da Tijuca' },
    { foto: 'botafogo/01', obra: 'Espaço comercial em Botafogo', alt: 'Lavabo com parede de tijolo aparente e espelho redondo em Botafogo' },
    { foto: 'cobertura-recreio/15', obra: 'Cobertura no Recreio', alt: 'Sala da cobertura no Recreio com forro iluminado e tapete claro' },
    { foto: 'sao-conrado/05', obra: 'Apartamento em São Conrado', alt: 'Mesa redonda de madeira na sala do apartamento em São Conrado' },
  ],
};

/** Só números que constam nos textos aprovados pela Pilon. */
export const numeros = [
  { antes: '+', valor: 7000, unidade: 'm²', titulo: 'Construídos e reformados', texto: 'No Rio de Janeiro e em São Paulo' },
  { valor: 5, unidade: 'anos', titulo: 'De obras executadas', texto: 'Em apartamentos, casas e espaços comerciais' },
  { valor: 450, unidade: 'm²', titulo: 'Da fundação à conclusão', texto: 'Área aproximada da residência Art Life, no Recreio' },
  { valor: 5, unidade: 'meses', titulo: 'Reforma completa', texto: 'Oceana Golf, apartamento de cerca de 250 m²' },
];

export const motivos = [
  {
    icone: 'capacete',
    titulo: 'Um engenheiro responde pela sua obra',
    texto:
      'O Matheus, engenheiro civil e sócio, coordena a execução e responde por ela. O atendimento é com o Alexander, também engenheiro e sócio.',
  },
  {
    icone: 'etapas',
    titulo: 'Todas as etapas sob gestão',
    texto:
      'A QEA gerencia as etapas e os fornecedores, como a marcenaria, e combina com o arquiteto o momento certo de cada um entrar na obra.',
  },
  {
    icone: 'orcamento',
    titulo: 'Orçamento depois da visita técnica',
    texto:
      'A QEA vai até o imóvel antes de orçar. O orçamento sai por escrito, explica como a obra vai funcionar e é apresentado em reunião.',
  },
  {
    icone: 'registro',
    titulo: 'Você acompanha cada etapa',
    texto: 'Fotos, vídeos e relatório registram a obra do início ao fim.',
  },
];

export const servicos = [
  {
    icone: 'apartamento',
    titulo: 'Reforma completa de apartamento',
    texto:
      'Elétrica, hidráulica, impermeabilização, forro e revestimentos numa obra só, com uma empresa responsável do início à entrega.',
    foto: 'oceana-golf/15',
    alt: 'Mesa de jantar redonda de madeira e cozinha escura integrada no Oceana Golf',
    credito: 'Projeto: Patricia Braga, arquiteta',
    foco: '50% 50%',
  },
  {
    icone: 'casa',
    titulo: 'Construção e reconstrução de casas',
    texto:
      'Da fundação à entrega, inclusive quando a estrutura existente não comporta o projeto e a reforma vira reconstrução.',
    foto: 'art-life/03',
    alt: 'Fachada da residência Art Life com brises de madeira e palmeiras',
    foco: '50% 40%',
  },
  {
    icone: 'gestao',
    titulo: 'Gerenciamento de obra',
    texto:
      'A QEA assume a gestão da obra, mesmo já iniciada, e coordena etapas e fornecedores até a conclusão.',
    foto: 'alphaville-marica/02',
    alt: 'Cozinha, jantar e sala integrados em Alphaville Maricá, com marcenaria, pedra e iluminação embutida',
    foco: '50% 50%',
  },
  {
    icone: 'loja',
    titulo: 'Reforma comercial',
    texto: 'Lojas e espaços comerciais, como a Pérola Esmalteria e a Cheirin Bão.',
    foto: 'perola-esmalteria/09',
    alt: 'Interior da Pérola Esmalteria com expositor de esmaltes, poltronas e luz linear',
    foco: '50% 50%',
  },
];

export const socios = [
  {
    nome: 'Alexander Olsen',
    foto: 'alexander-olsen',
    area: 'Comercial e atendimento',
    cargo: 'Engenheiro civil e sócio fundador da QEA',
    papel: 'Na QEA, cuida da área comercial e do atendimento ao cliente.',
    bio: [
      'Especializou-se em cálculo estrutural e tem pós-graduação em Patologia das Estruturas, área que estuda as causas dos danos em construções e como corrigi-los.',
      'Essa formação aparece na atenção à segurança e à durabilidade das obras e em um atendimento técnico, conduzido caso a caso.',
    ],
  },
  {
    nome: 'Matheus Santos',
    foto: 'matheus-santos',
    area: 'Gestão das obras',
    cargo: 'Engenheiro civil e sócio da QEA',
    papel: 'Na QEA, é o gestor das obras: coordena a execução e responde por ela.',
    bio: [
      'Acompanha os detalhes de perto e busca soluções seguras, eficientes e adequadas às necessidades de cada projeto.',
      'Seu foco é a qualidade técnica da execução e a experiência do cliente durante a obra.',
    ],
  },
];

/** Falas literais. Só foram ajustados, com aprovação, um erro na do Giovanni Vespe e as abreviações na do Edson Arnaud. */
interface Depoimento { nome: string; detalhe?: string; foto: string; fala: string[] }
/** Carrossel de cima */
export const depoimentos: Depoimento[] = [
  {
    nome: 'Edson Arnaud',
    foto: 'edson-arnaud',
    fala: ['Precisei de uma empresa pra executar uma grande reforma na minha casa, e fui indicado a QEA Engenharia, foi a melhor indicação que pude receber, eles realizaram tudo que eu e minha esposa pedimos, com todos os detalhes e ideias boas também. O comprometimento dessa empresa realmente fez a diferença, estamos muito felizes com resultado.'],
  },
  {
    nome: 'Patricia Braga',
    detalhe: 'arquiteta',
    foto: 'patricia-braga',
    fala: [
      'Quero registrar minha admiração e reconhecimento pelo excelente trabalho da nossa equipe de engenharia em todas as obras que realizamos juntos.',
      'Ter profissionais competentes, comprometidos e cuidadosos na execução faz toda diferença para que um projeto arquitetônico seja entregue com a qualidade que foi idealizada. Mais do que executar, vocês entendem a importância de cada detalhe, respeitam os prazos, buscam soluções técnicas eficientes e mantêm um padrão de organização e responsabilidade que transmite segurança durante todo o processo da obra.',
      'E é justamente esse cuidado que encontro no trabalho do Alexander e do Matheus, que acompanham cada etapa com atenção, responsabilidade e muito comprometimento, tornando a parceria ainda mais especial.',
      'É uma parceria baseada em confiança, respeito e muito profissionalismo. Como arquiteta, tenho tranquilidade em saber que meus projetos estão sendo conduzidos por uma equipe séria, dedicada e comprometida com a excelência em cada etapa.',
      'Meu agradecimento por todo empenho, parceria e pelo cuidado em transformar nossos projetos em realidade com tanta qualidade. 🤍',
    ],
  },
  {
    nome: 'Giovanni Vespe',
    detalhe: 'arquiteto',
    foto: 'giovanni-vespe',
    fala: [
      'Para nós, do escritório de arquitetura Giovanni Vespe, a parceria com a QeA representa a segurança de contar com uma equipe comprometida com a excelência em cada etapa da obra.',
      'A atenção, a disponibilidade e a busca por soluções fazem da QeA uma parceira fundamental para transformar o projeto em realidade, sempre com sensibilidade para compreender os desafios e disposição para solucioná-los de forma cuidadosa.',
      'A presença próxima dos dois engenheiros, Matheus e Alexander, é um grande diferencial. O acompanhamento técnico e o olhar atento aos detalhes garantem maior precisão na execução e contribuem para preservar a essência e a qualidade.',
      'Também destacamos o comprometimento de toda a equipe de prestadores, que atua de maneira integrada, responsável e alinhada aos mesmos valores de qualidade.',
      'É uma parceria pautada pela confiança, pelo diálogo e pelo respeito ao projeto, valores que consideramos essenciais para alcançar bons resultados!',
    ],
  },
  {
    nome: 'Jessica Perez',
    detalhe: 'arquiteta',
    foto: 'jessica-perez',
    fala: [
      'Uma das coisas que mais valorizo em uma parceria de obra é poder confiar em quem está do outro lado executando o projeto.',
      'É exatamente isso que encontrei na QeA. Uma equipe técnica, dedicada e muito responsável, que tem cuidado não só com a execução, mas com a qualidade daquilo que está sendo entregue.',
      'Para mim, como arquiteta, é muito importante saber que o projeto que foi pensado e detalhado será respeitado na obra e quando surgem desafios, existe conhecimento técnico e disposição para encontrar as melhores soluções.',
      'É uma parceria que me traz segurança e tranquilidade. E acredito que isso diz muito sobre uma equipe de obra em que não é simplesmente executar, é ter responsabilidade pelo resultado. Obrigada por serem parceiros!',
    ],
  },
];

/** Lista de baixo */
export const outrosDepoimentos: Depoimento[] = [
  {
    nome: 'Aline Coutinho',
    foto: 'aline-coutinho',
    fala: ['Minhas expectativas têm sido superadas a cada etapa. O compromisso e profissionalismo da equipe QEA têm tornado real a realização de um sonho. Isso faz toda a diferença no atendimento. Só tenho a agradecer!'],
  },
  {
    nome: 'Pérola Esmalteria',
    foto: 'perola-esmalteria',
    fala: ['Transformaram nossas ideias em realidade com cuidado, excelência e total suporte. Cumpriram todos os prazos e acompanharam cada fase de perto. O resultado superou minhas expectativas. Ficou exatamente como sonhei! Recomendo de olhos fechados.'],
  },
  {
    nome: 'Luiz e Roberta',
    detalhe: 'Unhas Cariocas, Bossa Nova Mall',
    foto: 'unhas-cariocas',
    fala: ['Contratamos a QeA Engenharia em 2025, para toda a obra de nossa loja, uma esmalteria, no shopping Bossa Nova Mall. Não nos arrependemos. Além de entregarem um serviço de alta qualidade, nos deram todo o suporte, antes, durante e até após o encerramento da obra. Só temos a agradecer ao Alexander e ao Matheus, os responsáveis pela empresa. Recomendamos muito!'],
  },
];

export const perguntas = [
  {
    p: 'A QEA faz o projeto de arquitetura?',
    r: 'Não. O projeto é do arquiteto, e a QEA executa e gerencia a obra a partir dele. Se você ainda não tem arquiteto, a QEA indica um arquiteto parceiro.',
  },
  {
    p: 'Quais regiões a QEA atende?',
    r: 'No Rio de Janeiro, a Zona Sul, a Barra da Tijuca e o Recreio. Em São Paulo, a QEA atua em obras com arquitetos parceiros.',
  },
  {
    p: 'Como funciona o orçamento?',
    r: 'Primeiro, a QEA faz uma visita técnica ao imóvel. Depois, prepara o orçamento por escrito, explicando como a obra vai funcionar, e o apresenta em reunião, de preferência no escritório da QEA, na Barra.',
  },
  {
    p: 'A QEA cuida da marcenaria e dos outros fornecedores?',
    r: 'Sim, da gestão. A marcenaria é terceirizada, e a QEA combina com ela e com o arquiteto o momento de entrar na obra e de fazer a medição de cada etapa.',
  },
  {
    p: 'Como eu acompanho a obra?',
    r: 'Por fotos, vídeos e relatório de cada etapa, do início ao fim.',
  },
  {
    p: 'Quanto custa uma obra com a QEA?',
    r: 'Depende do projeto e do imóvel. Por isso a QEA vai até o local antes de orçar: primeiro a visita técnica, depois o orçamento detalhado, por escrito.',
  },
];
