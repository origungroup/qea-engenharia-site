/**
 * Obras da QEA.
 *
 * Para incluir a Cosmos: crie src/assets/obras/cosmos/ com as fotos (01.jpg, 02.jpg…)
 * e acrescente um item no fim de `destaques`. A página monta o bloco sozinha.
 */
export type Destaque = {
  slug: string;
  nome: string;
  local?: string;
  descricao: string;
  ficha: { rotulo: string; valor: string }[];
  /** Fotos do cartão, na ordem: a primeira é a maior. */
  capa: { foto: string; alt: string; foco?: string }[];
  arranjo: 'retratos' | 'paisagem' | 'retratos-invertido';
  credito?: string;
};

export type Outra = {
  slug: string;
  nome: string;
  capa: { foto: string; alt: string; foco?: string }[];
};

export const destaques: Destaque[] = [
  {
    slug: 'oceana-golf',
    nome: 'Oceana Golf',
    local: 'Barra da Tijuca',
    descricao: 'Reforma completa de apartamento, com sala integrada à varanda.',
    ficha: [
      { rotulo: 'Área', valor: 'Cerca de 250 m²' },
      { rotulo: 'Duração', valor: '5 meses' },
      { rotulo: 'Projeto', valor: 'Patricia Braga, arquiteta' },
    ],
    capa: [
      { foto: '01', alt: 'Varanda com mesa redonda e vista para o campo de golfe e o mar' },
      { foto: '07', alt: 'Estar com sofá curvo, painel de madeira e estante iluminada' },
      { foto: '09', alt: 'Mesa de jantar com painel de madeira e pendentes metálicos', foco: '50% 60%' },
    ],
    arranjo: 'retratos',
    credito: 'Projeto: Patricia Braga, arquiteta',
  },
  {
    slug: 'art-life',
    nome: 'Art Life',
    local: 'Recreio',
    descricao: 'Residência que a QEA assumiu na fundação e levou até a conclusão.',
    ficha: [{ rotulo: 'Área', valor: 'Cerca de 450 m²' }],
    capa: [
      { foto: '18', alt: 'Fachada lateral com brises de madeira, vidro e jardim' },
      { foto: '07', alt: 'Piscina revestida em pastilha verde com deck' },
      { foto: '08', alt: 'Sala integrada com mesa de madeira e pé-direito alto' },
    ],
    arranjo: 'paisagem',
  },
  {
    slug: 'alphaville-marica',
    nome: 'Alphaville Maricá',
    descricao: 'Reforma de residência, com cozinha em ilha e closet integrado à varanda da suíte.',
    ficha: [{ rotulo: 'Área', valor: 'Cerca de 400 m²' }],
    capa: [
      { foto: '10', alt: 'Cozinha em ilha com bancada de madeira integrada à sala', foco: '50% 62%' },
      { foto: '12', alt: 'Sala com forro iluminado e painel de mármore', foco: '50% 45%' },
      { foto: '07', alt: 'Mesa de jantar com pendente e escada ao fundo', foco: '50% 45%' },
    ],
    arranjo: 'retratos-invertido',
  },
];

export const outras: Outra[] = [
  {
    slug: 'sao-conrado',
    nome: 'Apartamento em São Conrado',
    capa: [
      { foto: '16', alt: 'Sala de jantar com mesa redonda de madeira integrada ao estar' },
      { foto: '01', alt: 'Sofá claro diante de parede com textura e luz pontual' },
      { foto: '10', alt: 'Suíte com piso de madeira e porta para a varanda' },
    ],
  },
  {
    slug: 'barra-da-tijuca',
    nome: 'Apartamento na Barra da Tijuca',
    capa: [
      { foto: '01', alt: 'Sala com piso de madeira, forro iluminado e varanda ao fundo' },
      { foto: '03', alt: 'Estante com prateleiras iluminadas e móvel branco' },
      { foto: '14', alt: 'Sofá longo sob arandelas de luz indireta' },
    ],
  },
  {
    slug: 'cobertura-recreio',
    nome: 'Cobertura no Recreio',
    capa: [
      { foto: '16', alt: 'Sala da cobertura com forro iluminado e janelas amplas' },
      { foto: '01', alt: 'Terraço com piso amadeirado e guarda-corpo de vidro' },
      { foto: '11', alt: 'Estar com portal de madeira e piso amadeirado' },
      { foto: '17', alt: 'Cozinha com revestimento geométrico e bancada escura' },
    ],
  },
  {
    slug: 'perola-esmalteria',
    nome: 'Pérola Esmalteria',
    capa: [
      { foto: '01', alt: 'Recepção da loja com balcão ripado e parede iluminada', foco: '50% 40%' },
      { foto: '14', alt: 'Área de atendimento com poltronas e expositor de esmaltes', foco: '50% 60%' },
      { foto: '06', alt: 'Mesas de manicure com luminárias douradas', foco: '50% 65%' },
    ],
  },
  {
    slug: 'bluma',
    nome: 'Bluma',
    capa: [
      { foto: '18', alt: 'Lounge com sofá azul, vigas de madeira e estante com plantas', foco: '50% 55%' },
      { foto: '06', alt: 'Recepção com mesa orgânica e painel de madeira escura', foco: '50% 55%' },
      { foto: '03', alt: 'Salão com bancada, espelhos e luz linear', foco: '50% 50%' },
    ],
  },
  {
    slug: 'botafogo',
    nome: 'Espaço comercial em Botafogo',
    capa: [
      { foto: '02', alt: 'Lavabo com parede de tijolo aparente e cuba de apoio', foco: '50% 55%' },
      { foto: '12', alt: 'Bancada de pedra com cuba e espelho', foco: '50% 65%' },
      { foto: '05', alt: 'Lavatório com bancada de pedra contínua', foco: '50% 55%' },
    ],
  },
];
