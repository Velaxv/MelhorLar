/**
 * MelhorLar — main.js
 * Lógica do site: menu, renderização de produtos, filtros, busca
 */

document.addEventListener('DOMContentLoaded', () => {

  // ─── NAVBAR SCROLL SHADOW ───────────────────────────────────────
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // ─── MOBILE MENU ────────────────────────────────────────────────
  const hamburger    = document.getElementById('hamburger');
  const mobileMenu   = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', mobileMenu.classList.contains('open'));
    });

    // Fecha ao clicar em qualquer link do menu mobile
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ─── BUSCA (hero + nav) ──────────────────────────────────────────
  const setupSearch = (inputId, btnId) => {
    const input = document.getElementById(inputId);
    const btn   = document.getElementById(btnId);
    if (!input) return;

    const doSearch = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) return;
      // Filtra cards visíveis
      const cards = document.querySelectorAll('.product-card');
      if (!cards.length) return;
      cards.forEach(card => {
        const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
        const desc  = card.querySelector('.card-desc')?.textContent.toLowerCase()  || '';
        card.style.display = (title.includes(q) || desc.includes(q)) ? '' : 'none';
      });
      // Atualiza filtros visuais
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
    };

    if (btn) btn.addEventListener('click', doSearch);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
  };

  setupSearch('hero-search-input', 'hero-search-btn');
  setupSearch('nav-search-input', 'nav-search-btn');

  // ─── RENDERIZAR PRODUTOS ─────────────────────────────────────────
  const grid = document.getElementById('products-grid');
  if (grid && typeof produtos !== 'undefined') {
    // Filtramos apenas os produtos ativos
    const produtosAtivos = produtos.filter(p => p.ativo === true);

    const renderGrid = (lista) => {
      grid.innerHTML = lista.length
        ? lista.map(buildCard).join('')
        : `<p style="grid-column:1/-1;text-align:center;color:var(--text-3);padding:2rem">
             Nenhum produto encontrado nesta categoria ainda. Em breve!
           </p>`;
    };
    renderGrid(produtosAtivos);

    // ─── FILTROS POR CATEGORIA ───────────────────────────────────
    const pills = document.querySelectorAll('.cat-pill');
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const catId = pill.dataset.cat;
        const lista = catId === 'todos'
          ? produtosAtivos
          : produtosAtivos.filter(p => p.categoria === catId);

        renderGrid(lista);

        // Scroll suave até os produtos
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ─── RENDERIZAR CATEGORIAS (categorias.html) ─────────────────────
  const catGrid = document.getElementById('categories-grid');
  if (catGrid && typeof categoriasCompletas !== 'undefined') {
    catGrid.innerHTML = categoriasCompletas.map(cat => `
      <a href="index.html?cat=${cat.id}" class="category-card" id="cat-${cat.id}">
        <div class="cat-icon">${cat.emoji}</div>
        <div>
          <p class="cat-name">${cat.nome}</p>
          <p class="cat-count">${cat.count} produtos</p>
        </div>
      </a>
    `).join('');
  }

  // ─── FILTRO POR QUERY STRING (?cat=xxx) ─────────────────────────
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('cat');
  if (catParam && catParam !== 'todos') {
    const pill = document.querySelector(`.cat-pill[data-cat="${catParam}"]`);
    if (pill) pill.click();
  }

  // ─── NEWSLETTER FORM ─────────────────────────────────────────────
  const form = document.getElementById('newsletter-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn   = form.querySelector('button');
      if (!input?.value) return;

      // Feedback visual
      btn.textContent = '✓ Inscrito!';
      btn.style.background = 'var(--success)';
      btn.disabled = true;
      input.value = '';

      setTimeout(() => {
        btn.textContent = 'Quero receber!';
        btn.style.background = '';
        btn.disabled = false;
      }, 4000);
    });
  }

  // ─── BACK TO TOP (botão flutuante) ───────────────────────────────
  const backTopBtn = document.createElement('button');
  backTopBtn.id = 'back-to-top';
  backTopBtn.setAttribute('aria-label', 'Voltar ao topo');
  backTopBtn.innerHTML = '↑';
  backTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    color: white;
    font-size: 1.2rem;
    font-weight: 700;
    box-shadow: 0 4px 16px rgba(232,100,10,.35);
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 300ms ease, transform 300ms ease;
    pointer-events: none;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border: none;
    font-family: inherit;
  `;
  document.body.appendChild(backTopBtn);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    backTopBtn.style.opacity      = show ? '1' : '0';
    backTopBtn.style.transform    = show ? 'translateY(0)' : 'translateY(12px)';
    backTopBtn.style.pointerEvents = show ? 'auto' : 'none';
  }, { passive: true });

  backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── INTERSECTION OBSERVER (animate cards on scroll) ─────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  // Observa elementos com classe .fade-up
  setTimeout(() => {
    document.querySelectorAll('.product-card').forEach((el, i) => {
      el.style.opacity    = '0';
      el.style.transform  = 'translateY(22px)';
      el.style.transition = `opacity 0.5s ${i * 0.08}s ease, transform 0.5s ${i * 0.08}s ease`;
      observer.observe(el);
    });
  }, 50);

});
