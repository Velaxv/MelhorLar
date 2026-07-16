/**
 * MelhorLar — Catálogo de produtos
 * Amazon Associates tag: melhorlar-20
 */

const AMAZON_TAG = 'melhorlar-20';

const categorias = [
  { id: 'todos',            nome: 'Todos',            emoji: '⌂' },
  { id: 'eletrodomesticos', nome: 'Eletrodomésticos', emoji: '⚡' },
  { id: 'cozinha',          nome: 'Cozinha',          emoji: '🍳' },
  { id: 'organizacao',      nome: 'Organização',      emoji: '▦' },
  { id: 'iluminacao',       nome: 'Iluminação',       emoji: '✦' },
  { id: 'limpeza',          nome: 'Limpeza',          emoji: '◎' },
  { id: 'conforto',         nome: 'Conforto',         emoji: '◈' },
];

const produtos = [
  {
    id: 1,
    slug: 'philips-walita-airfryer-serie-1000-xl',
    asin: 'B0D98VXWXB',
    titulo: 'Philips Walita Airfryer Série 1000 XL — 6,2L',
    subtitulo: 'RapidAir, 12 modos, 1.700W e até 90% menos óleo',
    categoria: 'eletrodomesticos',
    categoriaLabel: 'Eletrodomésticos',
    imagem: 'images/airfryer-philips-walita-xl.jpg',
    resumo: 'Airfryer XL da Philips Walita com 6,2L, tecnologia RapidAir e controle simples. Ideal para famílias — marca com garantia de 2 anos no Brasil.',
    avaliacao: 4.8,
    numAvaliacoes: 1899,
    preco: { min: 370, max: 450 },
    badges: ['Mais Vendido', 'Escolha da Amazon'],
    amazon: 'https://link.amazon/B02oClyl8',
    pros: [
      'Capacidade XL de 6,2L — ideal para famílias',
      'Tecnologia RapidAir: resultado mais crocante',
      '12 modos de preparo e até 200°C',
      'Até 90% menos óleo que fritura tradicional',
      '2 anos de garantia oficial Philips',
    ],
    cons: [
      'Controle analógico (sem painel touch)',
      'Ocupa espaço generoso na bancada',
    ],
    score: 9.3,
    destaque: true,
    ativo: true,
    reviewUrl: 'philips-walita-airfryer-serie-1000-xl.html',
  },
  {
    id: 2,
    slug: 'wap-silent-speed-max',
    asin: 'B0BT26M491',
    titulo: 'WAP Silent Speed Max 3 em 1 — aspirador vertical',
    subtitulo: '1.350W, vertical + mão, filtro HEPA e cabo de 5 m',
    categoria: 'limpeza',
    categoriaLabel: 'Limpeza',
    imagem: 'images/wap-silent-speed-max.jpg',
    resumo: 'Aspirador vertical WAP 3 em 1 para limpeza rápida do dia a dia. Leve, com boa sucção na faixa de preço e milhares de avaliações na Amazon.',
    avaliacao: 4.7,
    numAvaliacoes: 11907,
    preco: { min: 180, max: 230 },
    badges: ['Mais Vendido', 'Escolha da Amazon'],
    amazon: 'https://link.amazon/B05tCCArC',
    pros: [
      'Formato 3 em 1: vertical, mão e bicos',
      'Potência de 1.350W para o dia a dia',
      'Filtro HEPA e cabo longo (~5 m)',
      'Marca WAP consolidada em limpeza',
      'Preço acessível vs. sem fio premium',
    ],
    cons: [
      'Tem fio (não é cordless)',
      'Não substitui aspirador de alto volume para obra',
      'Saída de ar pode incomodar em alguns modelos WAP',
    ],
    score: 8.9,
    destaque: true,
    ativo: true,
    reviewUrl: 'wap-silent-speed-max.html',
  },
  {
    id: 3,
    slug: 'brinox-panelas-ceramic-life-5-pecas',
    asin: 'B0DDZJ18T2',
    titulo: 'Brinox Ceramic Life Smart Plus — 5 peças',
    subtitulo: 'Antiaderente cerâmico, livre de PFOA e compatível com indução',
    categoria: 'cozinha',
    categoriaLabel: 'Cozinha',
    imagem: 'images/brinox-panelas-ceramic-life-5p.jpg',
    resumo: 'Conjunto Brinox com revestimento cerâmico, fundo de indução e tampas de vidro. Bom equilíbrio entre qualidade de marca e preço na Amazon.',
    avaliacao: 4.7,
    numAvaliacoes: 1403,
    preco: { min: 370, max: 420 },
    badges: ['Custo-benefício', 'Escolha da Amazon'],
    amazon: 'https://www.amazon.com.br/dp/B0DDZJ18T2?tag=melhorlar-20',
    pros: [
      'Revestimento cerâmico antiaderente sem PFOA',
      'Compatível com indução, gás e elétrico',
      'Tampas de vidro temperado com saída de vapor',
      'Marca brasileira com boa reputação',
    ],
    cons: [
      'Antiaderente cerâmico exige cuidados (sem metal)',
      'Preço pode subir fora de promoção',
    ],
    score: 8.8,
    destaque: true,
    ativo: true,
    reviewUrl: 'brinox-panelas-ceramic-life-5-pecas.html',
  },
  {
    id: 4,
    slug: 'flash-limp-mop-giratorio',
    asin: 'B07NQ9PFKN',
    titulo: 'Flash Limp Mop Giratório Fit — balde 8 L',
    subtitulo: 'Mop com centrifuga, limpeza de piso sem encharcar',
    categoria: 'limpeza',
    categoriaLabel: 'Limpeza',
    imagem: 'images/flash-limp-mop-giratorio.jpg',
    resumo: 'Um dos mops mais vendidos do Brasil. Balde com centrífuga, uso simples e preço baixo — ideal para quem quer agilizar a faxina.',
    avaliacao: 4.6,
    numAvaliacoes: 71618,
    preco: { min: 60, max: 85 },
    badges: ['Mais Vendido', 'Custo-benefício'],
    amazon: 'https://link.amazon/B07U1D2M9',
    pros: [
      'Dezenas de milhares de avaliações na Amazon',
      'Centrífuga reduz excesso de água no mop',
      'Preço acessível e reposição de refis comum',
      'Marca Flash Limp fácil de achar',
      'Ótimo para apartamento e uso diário',
    ],
    cons: [
      'Não substitui lavagem profunda de piso sujo de obra',
      'Refil precisa ser trocado com o tempo',
      'Balde ocupa espaço de armazenamento',
    ],
    score: 8.5,
    destaque: true,
    ativo: true,
    reviewUrl: 'flash-limp-mop-giratorio.html',
  },
  {
    id: 5,
    slug: 'mondial-liquidificador-turbo-power-l99',
    asin: 'B07QKN5NF1',
    titulo: 'Mondial Liquidificador Turbo Power L-99 — 550W',
    subtitulo: 'Copo San Cristal, 3 velocidades + pulsar, até 2,2 L',
    categoria: 'cozinha',
    categoriaLabel: 'Cozinha',
    imagem: 'images/mondial-liquidificador-l99.jpg',
    resumo: 'Clássico custo-benefício da Mondial: 550W, copo resistente e preço de entrada. Um dos liquidificadores mais vendidos da Amazon Brasil.',
    avaliacao: 4.6,
    numAvaliacoes: 23722,
    preco: { min: 90, max: 120 },
    badges: ['Mais Vendido', 'Escolha da Amazon'],
    amazon: 'https://link.amazon/B00xoI2aG',
    pros: [
      'Preço acessível com marca conhecida',
      '550W suficiente para sucos e vitaminas',
      'Copo San Cristal resistente e transparente',
      '3 velocidades + função pulsar',
      'Lâminas em inox',
    ],
    cons: [
      'Não é o ideal para gelo em grande quantidade todo dia',
      'Ruído típico de liquidificador de entrada',
      'Conferir voltagem (110V / 220V) antes de comprar',
    ],
    score: 8.7,
    destaque: true,
    ativo: true,
    reviewUrl: 'mondial-liquidificador-turbo-power-l99.html',
  },
  {
    id: 6,
    slug: 'luminaria-led-controle-remoto',
    titulo: 'Luminária de Teto LED com Controle',
    subtitulo: '3 temperaturas de cor e instalação em minutos',
    categoria: 'iluminacao',
    categoriaLabel: 'Iluminação',
    imagem: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80',
    resumo: 'Brilho e temperatura de cor reguláveis por controle. Economia de energia.',
    avaliacao: 4.7,
    numAvaliacoes: 2109,
    preco: { min: 129, max: 179 },
    badges: ['Em análise'],
    amazon: 'COLE_SEU_LINK_AMAZON_AQUI',
    pros: ['3 temperaturas de luz', 'Brilho regulável', 'LED durável'],
    cons: ['Não compatível com dimmer convencional'],
    score: 9.0,
    destaque: false,
    ativo: false,
  },
];

const categoriasCompletas = [
  { id: 'eletrodomesticos', nome: 'Eletrodomésticos', emoji: '⚡', count: 1, desc: 'Airfryers, cafeteiras e pequenos eletros' },
  { id: 'cozinha',          nome: 'Cozinha',           emoji: '🍳', count: 2, desc: 'Panelas, liquidificadores e gadgets' },
  { id: 'organizacao',      nome: 'Organização',       emoji: '▦', count: 0, desc: 'Caixas, prateleiras e sistemas' },
  { id: 'iluminacao',       nome: 'Iluminação',        emoji: '✦', count: 0, desc: 'LEDs, luminárias e fitas de luz' },
  { id: 'limpeza',          nome: 'Limpeza',           emoji: '◎', count: 2, desc: 'Aspiradores, mops e acessórios' },
  { id: 'conforto',         nome: 'Conforto',          emoji: '◈', count: 0, desc: 'Travesseiros, ar e bem-estar' },
];

function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function formatPrice(min, max) {
  const fmt = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  if (min === max) return fmt(min);
  return `${fmt(min)} – ${fmt(max)}`;
}

function hasAmazonLink(url) {
  return Boolean(url && !String(url).includes('COLE_SEU_LINK'));
}

function buildCard(produto) {
  const badgesHTML = (produto.badges || [])
    .slice(0, 2)
    .map((b) => {
      const cls =
        b === 'Mais Vendido' || b === 'Escolha da Amazon' ? 'badge-hot' :
        b === 'Custo-benefício' || b === 'Custo-Benefício' ? 'badge-best' :
        b === 'Em análise' || b === 'Lançamento' ? 'badge-new' :
        'badge-sale';
      return `<span class="badge ${cls}">${b}</span>`;
    })
    .join('');

  const amazonBtn = hasAmazonLink(produto.amazon)
    ? `<a href="${produto.amazon}" target="_blank" rel="noopener sponsored nofollow" class="btn-cta btn-amazon">Ver na Amazon</a>`
    : `<span class="btn-cta btn-disabled">Link em breve</span>`;

  const reviewBtn = produto.reviewUrl
    ? `<a href="${produto.reviewUrl}" class="btn-cta btn-review">Ler review completa</a>`
    : '';

  const scoreHTML = produto.score
    ? `<div class="card-score" aria-label="Nota MelhorLar: ${produto.score} de 10">${produto.score}</div>`
    : '';

  return `
    <article class="product-card fade-up" id="produto-${produto.id}">
      <div class="card-img">
        <img src="${produto.imagem}" alt="${produto.titulo}" loading="lazy" width="800" height="800">
        <div class="card-badges">${badgesHTML}</div>
        ${scoreHTML}
      </div>
      <div class="card-body">
        <p class="card-cat">${produto.categoriaLabel}</p>
        <h3 class="card-title">${produto.titulo}</h3>
        <p class="card-desc">${produto.resumo}</p>
        <div class="card-rating">
          <div class="stars" aria-label="Avaliação: ${produto.avaliacao} de 5">${renderStars(produto.avaliacao)}</div>
          <span class="rating-val">${produto.avaliacao}</span>
          <span class="rating-cnt">(${produto.numAvaliacoes.toLocaleString('pt-BR')})</span>
        </div>
        <div class="card-price">
          <span class="price-lbl">A partir de</span>
          <span class="price-val">${formatPrice(produto.preco.min, produto.preco.max)}</span>
        </div>
        <div class="card-ctas">
          ${amazonBtn}
          ${reviewBtn}
        </div>
      </div>
    </article>`;
}
