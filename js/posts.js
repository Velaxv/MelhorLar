/**
 * MelhorLar — Banco de Dados de Produtos
 * ----------------------------------------
 * Substitua os links "COLE_SEU_LINK_AQUI" pelos seus links de afiliado reais.
 * Como gerar os links:
 *   Amazon:       associados.amazon.com.br → Ferramentas → Construtor de Links
 *   Shopee:       affiliate.shopee.com.br → Obter Link
 *   Mercado Livre: afiliados.mercadolivre.com.br → Criar Link
 */

const categorias = [
  { id: 'todos',          nome: 'Todos',           emoji: '🏠' },
  { id: 'eletrodomesticos', nome: 'Eletrodomésticos', emoji: '⚡' },
  { id: 'cozinha',        nome: 'Cozinha',          emoji: '🍳' },
  { id: 'organizacao',    nome: 'Organização',      emoji: '📦' },
  { id: 'iluminacao',     nome: 'Iluminação',       emoji: '💡' },
  { id: 'limpeza',        nome: 'Limpeza',          emoji: '🧹' },
  { id: 'conforto',       nome: 'Conforto',         emoji: '🛋️' },
];

const produtos = [
  {
    id: 1,
    slug: 'philips-walita-airfryer-serie-1000-xl',
    titulo: 'Philips Walita Airfryer Série 1000 XL — 6,2 Litros',
    subtitulo: 'Tecnologia RapidAir, 12 modos de preparo, até 90% menos óleo e 2 anos de garantia',
    categoria: 'eletrodomesticos',
    categoriaLabel: 'Eletrodomésticos',
    imagem: 'https://images.unsplash.com/photo-1585515656971-e31ed12f2bff?w=600&q=80',
    resumo: 'A fritadeira sem óleo mais vendida do Brasil. Com 6,2 litros de capacidade, tecnologia RapidAir e 12 modos de preparo, é ideal para a família inteira.',
    avaliacao: 4.8,
    numAvaliacoes: 8743,
    preco: { min: 699, max: 849 },
    badges: ['Mais Vendido', 'Marca Premium'],
    plataformas: {
      amazon:       'https://link.amazon/A02KzRtfZ',
      shopee:       'COLE_SEU_LINK_SHOPEE_AQUI',
      mercadolivre: 'https://meli.la/1YL4fTX',
    },
    pros: [
      'Capacidade XL de 6,2L — ideal para famílias',
      'Tecnologia RapidAir: crocante por fora, macio por dentro',
      '12 modos de preparo pré-configurados',
      'Até 90% menos óleo em comparação à fritura tradicional',
      '2 anos de garantia oficial Philips',
    ],
    cons: [
      'Preço mais elevado que concorrentes sem marca',
      'Ocupa um espaço considerável na bancada',
    ],
    score: 9.5,
    destaque: true,
    ativo: true,
    reviewUrl: 'philips-walita-airfryer-serie-1000-xl.html',
  },
  {
    id: 2,
    slug: 'aspirador-robo-wifi',
    titulo: 'Aspirador Robô com Wi-Fi e Controle por App',
    subtitulo: 'Mapeamento inteligente, agendamento automático e compatível com Alexa',
    categoria: 'limpeza',
    categoriaLabel: 'Limpeza',
    imagem: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    resumo: 'Esqueça de varrer o chão. O robô aspira e retorna sozinho para a base. Compatible com Alexa e Google Assistente.',
    avaliacao: 4.6,
    numAvaliacoes: 1876,
    preco: { min: 599, max: 749 },
    badges: ['Lançamento'],
    plataformas: {
      amazon:       'COLE_SEU_LINK_AMAZON_AQUI',
      shopee:       'COLE_SEU_LINK_SHOPEE_AQUI',
      mercadolivre: 'COLE_SEU_LINK_ML_AQUI',
    },
    pros: [
      'Controle total pelo smartphone',
      'Mapeamento preciso dos cômodos',
      'Funciona com carpetes e pisos',
      'Retorno automático à base de carregamento',
    ],
    cons: [
      'Preço mais elevado que modelos básicos',
      'Pode ter dificuldade com fios no chão',
    ],
    score: 8.9,
    destaque: true,
    ativo: false,
  },
  {
    id: 3,
    slug: 'jogo-panelas-antiaderente',
    titulo: 'Jogo de Panelas Antiaderente 5 Peças',
    subtitulo: 'Revestimento triplo de cerâmica, cabos ergonômicos e indução compatível',
    categoria: 'cozinha',
    categoriaLabel: 'Cozinha',
    imagem: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    resumo: 'Conjunto completo para equipar a cozinha de uma vez. Antiaderente de verdade, sem PFOA e compatível com fogão à indução.',
    avaliacao: 4.7,
    numAvaliacoes: 2543,
    preco: { min: 189, max: 239 },
    badges: ['Custo-Benefício'],
    plataformas: {
      amazon:       'COLE_SEU_LINK_AMAZON_AQUI',
      shopee:       'COLE_SEU_LINK_SHOPEE_AQUI',
      mercadolivre: 'COLE_SEU_LINK_ML_AQUI',
    },
    pros: [
      'Revestimento antiaderente triplo',
      'Funciona em fogão a indução',
      'Livre de PFOA e substâncias tóxicas',
      '5 peças para toda a família',
    ],
    cons: [
      'Não é indicado para lava-louças',
      'Tampa de vidro vende separado em alguns modelos',
    ],
    score: 8.7,
    destaque: true,
    ativo: false,
  },
  {
    id: 4,
    slug: 'purificador-agua-compacto',
    titulo: 'Purificador de Água com Filtro de 3 Estágios',
    subtitulo: 'Remove cloro, metais pesados e impurezas. Instalação rápida na torneira',
    categoria: 'cozinha',
    categoriaLabel: 'Cozinha',
    imagem: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
    resumo: 'Água pura direto da torneira. Elimina cloro, flúor, metais pesados e contaminantes com tecnologia de 3 estágios de filtragem.',
    avaliacao: 4.5,
    numAvaliacoes: 987,
    preco: { min: 149, max: 199 },
    badges: ['Saúde'],
    plataformas: {
      amazon:       'COLE_SEU_LINK_AMAZON_AQUI',
      shopee:       'COLE_SEU_LINK_SHOPEE_AQUI',
      mercadolivre: 'COLE_SEU_LINK_ML_AQUI',
    },
    pros: [
      'Instalação fácil sem encanador',
      'Filtro dura até 6 meses',
      '3 estágios de filtragem',
      'Compacto — não ocupa espaço',
    ],
    cons: [
      'Filtro de reposição tem custo semestral',
      'Fluxo de água reduzido durante a filtragem',
    ],
    score: 8.4,
    destaque: false,
    ativo: false,
  },
  {
    id: 5,
    slug: 'organizador-modular-armario',
    titulo: 'Kit Organizador Modular para Armário — 6 peças',
    subtitulo: 'Gavetas, divisórias e caixas empilháveis. Transforma qualquer armário',
    categoria: 'organizacao',
    categoriaLabel: 'Organização',
    imagem: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    resumo: 'O segredo para um armário sempre organizado. Sistema modular que se adapta a qualquer espaço, com gavetas transparentes e empilháveis.',
    avaliacao: 4.6,
    numAvaliacoes: 1432,
    preco: { min: 79, max: 119 },
    badges: ['Melhor Avaliado'],
    plataformas: {
      amazon:       'COLE_SEU_LINK_AMAZON_AQUI',
      shopee:       'COLE_SEU_LINK_SHOPEE_AQUI',
      mercadolivre: 'COLE_SEU_LINK_ML_AQUI',
    },
    pros: [
      'Sistema modular expansível',
      'Transparente — fácil de localizar itens',
      'Empilhável — aproveita o espaço vertical',
      'Plástico resistente e fácil de lavar',
    ],
    cons: [
      'Montagem exige um pouco de paciência',
      'Não inclui etiquetas de identificação',
    ],
    score: 8.6,
    destaque: false,
    ativo: false,
  },
  {
    id: 6,
    slug: 'luminaria-led-controle-remoto',
    titulo: 'Luminária de Teto LED com Controle Remoto',
    subtitulo: '3 temperaturas de cor, regulagem de brilho e instalação em 5 minutos',
    categoria: 'iluminacao',
    categoriaLabel: 'Iluminação',
    imagem: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&q=80',
    resumo: 'Ilumine qualquer ambiente com estilo. Regulagem de brilho e temperatura de cor pelo controle remoto. Economia de até 70% de energia.',
    avaliacao: 4.7,
    numAvaliacoes: 2109,
    preco: { min: 129, max: 179 },
    badges: ['Economia', 'Mais Vendido'],
    plataformas: {
      amazon:       'COLE_SEU_LINK_AMAZON_AQUI',
      shopee:       'COLE_SEU_LINK_SHOPEE_AQUI',
      mercadolivre: 'COLE_SEU_LINK_ML_AQUI',
    },
    pros: [
      '3 temperaturas de luz (fria, neutra, quente)',
      'Brilho regulável de 10% a 100%',
      'Instala em qualquer ponto de luz',
      'LED de alta durabilidade (25.000 horas)',
    ],
    cons: [
      'Controle remoto funciona em linha direta',
      'Não compatível com dimmer convencional',
    ],
    score: 9.0,
    destaque: true,
    ativo: false,
  },
];

// Categorias da página de categorias (mais detalhadas)
const categoriasCompletas = [
  { id: 'eletrodomesticos', nome: 'Eletrodomésticos', emoji: '⚡', count: 1, desc: 'Airfryer, cafeteiras, aspiradores e muito mais' },
  { id: 'cozinha',          nome: 'Cozinha',           emoji: '🍳', count: 0, desc: 'Panelas, utensílios, organizadores e gadgets' },
  { id: 'organizacao',      nome: 'Organização',       emoji: '📦', count: 0, desc: 'Caixas, prateleiras e sistemas de organização' },
  { id: 'iluminacao',       nome: 'Iluminação',        emoji: '💡', count: 0, desc: 'LEDs, luminárias, fitas de luz e muito mais' },
  { id: 'limpeza',          nome: 'Limpeza',           emoji: '🧹', count: 0, desc: 'Aspiradores, esfregões, produtos e robôs' },
  { id: 'conforto',         nome: 'Conforto',          emoji: '🛋️', count: 0, desc: 'Travesseiros, purificadores de ar, ventiladores' },
];

// Helpers
function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function formatPrice(min, max) {
  if (min === max) return `R$ ${min.toFixed(2).replace('.', ',')}`;
  return `R$ ${min.toFixed(0)} – ${max.toFixed(0)}`;
}

function buildCard(produto) {
  const badgesHTML = produto.badges
    .map(b => {
      const cls = b === 'Mais Vendido' ? 'badge-hot'
                : b === 'Custo-Benefício' ? 'badge-best'
                : b === 'Lançamento' ? 'badge-new'
                : 'badge-sale';
      return `<span class="badge ${cls}">${b}</span>`;
    })
    .join('');

  // Lógica de botões reais vs "Em breve"
  const renderCTA = (plataforma, url, label, btnClass) => {
    if (!url || url.includes('COLE_SEU_LINK')) {
      return `<span class="btn-cta btn-disabled" style="background:var(--bg-alt);color:var(--text-3);border:1px solid var(--border);cursor:default;opacity:0.75">${label} — Em breve</span>`;
    }
    return `<a href="${url}" target="_blank" rel="noopener sponsored" class="btn-cta ${btnClass}">
              ${label}
            </a>`;
  };

  const reviewBtnHTML = produto.reviewUrl 
    ? `<a href="${produto.reviewUrl}" class="btn-cta" style="background:var(--bg-alt);color:var(--text);border:1.5px solid var(--border);margin-bottom:var(--s2);text-align:center;font-weight:700">📖 Ler Review Completa</a>`
    : '';

  return `
    <article class="product-card fade-up" id="produto-${produto.id}">
      <div class="card-img">
        <img src="${produto.imagem}" alt="${produto.titulo}" loading="lazy">
        <div class="card-badges">${badgesHTML}</div>
      </div>
      <div class="card-body">
        <p class="card-cat">${produto.categoriaLabel}</p>
        <h3 class="card-title">${produto.titulo}</h3>
        <p class="card-desc">${produto.resumo}</p>
        <div class="card-rating">
          <div class="stars" aria-label="Avaliação: ${produto.avaliacao} de 5 estrelas">${renderStars(produto.avaliacao)}</div>
          <span class="rating-val">${produto.avaliacao}</span>
          <span class="rating-cnt">(${produto.numAvaliacoes.toLocaleString('pt-BR')})</span>
        </div>
        <div class="card-price">
          <span class="price-lbl">A partir de</span>
          <span class="price-val">${formatPrice(produto.preco.min, produto.preco.max)}</span>
        </div>
        <div class="card-ctas">
          ${reviewBtnHTML}
          ${renderCTA('amazon', produto.plataformas.amazon, '🛒 Ver na Amazon', 'btn-amazon')}
          ${renderCTA('shopee', produto.plataformas.shopee, '🛍️ Ver na Shopee', 'btn-shopee')}
          ${renderCTA('mercadolivre', produto.plataformas.mercadolivre, '🟡 Ver no Mercado Livre', 'btn-ml')}
        </div>
      </div>
    </article>`;
}
