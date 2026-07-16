/**
 * MelhorLar — Catálogo de produtos
 * ---------------------------------
 * Amazon Associates tag: melhorlar-20
 * Formato recomendado de link:
 *   https://www.amazon.com.br/dp/ASIN?tag=melhorlar-20
 * Ou short link do SiteStripe / Construtor de Links.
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
    amazon: `https://www.amazon.com.br/dp/B0D98VXWXB?tag=${AMAZON_TAG}`,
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
    slug: 'aspirador-robo-wifi',
    titulo: 'Aspirador Robô com Wi-Fi e App',
    subtitulo: 'Mapeamento inteligente e compatível com Alexa',
    categoria: 'limpeza',
    categoriaLabel: 'Limpeza',
    imagem: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    resumo: 'Aspira e retorna sozinho à base. Controle pelo celular e assistentes de voz.',
    avaliacao: 4.6,
    numAvaliacoes: 1876,
    preco: { min: 599, max: 749 },
    badges: ['Em análise'],
    amazon: 'COLE_SEU_LINK_AMAZON_AQUI',
    pros: [
      'Controle total pelo smartphone',
      'Mapeamento dos cômodos',
      'Retorno automático à base',
    ],
    cons: [
      'Preço elevado vs. modelos básicos',
      'Pode enrolar fios no chão',
    ],
    score: 8.9,
    destaque: true,
    ativo: false,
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
    amazon: `https://www.amazon.com.br/dp/B0DDZJ18T2?tag=${AMAZON_TAG}`,
    pros: [
      'Revestimento cerâmico antiaderente sem PFOA',
      'Compatível com indução, gás e elétrico',
      'Tampas de vidro temperado com saída de vapor',
      'Marca brasileira com boa reputação',
      'Acabamento granito elegante',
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
    slug: 'purificador-agua-compacto',
    titulo: 'Purificador de Água 3 Estágios',
    subtitulo: 'Remove cloro, metais pesados e impurezas',
    categoria: 'cozinha',
    categoriaLabel: 'Cozinha',
    imagem: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80',
    resumo: 'Água filtrada direto da torneira, com instalação rápida e filtro de longa duração.',
    avaliacao: 4.5,
    numAvaliacoes: 987,
    preco: { min: 149, max: 199 },
    badges: ['Saúde'],
    amazon: 'COLE_SEU_LINK_AMAZON_AQUI',
    pros: [
      'Instalação sem encanador',
      'Filtro com duração de até 6 meses',
      '3 estágios de filtragem',
    ],
    cons: [
      'Filtro de reposição tem custo periódico',
    ],
    score: 8.4,
    destaque: false,
    ativo: false,
  },
  {
    id: 5,
    slug: 'organizador-modular-armario',
    titulo: 'Kit Organizador Modular — 6 peças',
    subtitulo: 'Gavetas e caixas empilháveis para qualquer armário',
    categoria: 'organizacao',
    categoriaLabel: 'Organização',
    imagem: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    resumo: 'Sistema modular transparente e empilhável para transformar armários bagunçados.',
    avaliacao: 4.6,
    numAvaliacoes: 1432,
    preco: { min: 79, max: 119 },
    badges: ['Melhor avaliado'],
    amazon: 'COLE_SEU_LINK_AMAZON_AQUI',
    pros: [
      'Modular e expansível',
      'Transparente — fácil de achar itens',
      'Empilhável',
    ],
    cons: [
      'Montagem pede um pouco de paciência',
    ],
    score: 8.6,
    destaque: false,
    ativo: false,
  },
  {
    id: 6,
    slug: 'luminaria-led-controle-remoto',
    titulo: 'Luminária de Teto LED com Controle',
    subtitulo: '3 temperaturas de cor e instalação em minutos',
    categoria: 'iluminacao',
    categoriaLabel: 'Iluminação',
    imagem: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80',
    resumo: 'Brilho e temperatura de cor reguláveis por controle. Economia de até 70% de energia.',
    avaliacao: 4.7,
    numAvaliacoes: 2109,
    preco: { min: 129, max: 179 },
    badges: ['Economia'],
    amazon: 'COLE_SEU_LINK_AMAZON_AQUI',
    pros: [
      '3 temperaturas de luz',
      'Brilho de 10% a 100%',
      'LED de alta durabilidade',
    ],
    cons: [
      'Não compatível com dimmer convencional',
    ],
    score: 9.0,
    destaque: true,
    ativo: false,
  },
];

const categoriasCompletas = [
  { id: 'eletrodomesticos', nome: 'Eletrodomésticos', emoji: '⚡', count: 1, desc: 'Airfryers, cafeteiras e pequenos eletros' },
  { id: 'cozinha',          nome: 'Cozinha',           emoji: '🍳', count: 1, desc: 'Panelas, utensílios e gadgets' },
  { id: 'organizacao',      nome: 'Organização',       emoji: '▦', count: 0, desc: 'Caixas, prateleiras e sistemas' },
  { id: 'iluminacao',       nome: 'Iluminação',        emoji: '✦', count: 0, desc: 'LEDs, luminárias e fitas de luz' },
  { id: 'limpeza',          nome: 'Limpeza',           emoji: '◎', count: 0, desc: 'Aspiradores, esfregões e robôs' },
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
