/**
 * MelhorLar — main.js
 * Menu, produtos, filtros, busca e interações de UI
 */

document.addEventListener('DOMContentLoaded', () => {

  // ─── NAVBAR SCROLL ─────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ─── MOBILE MENU ───────────────────────────────────────────────
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ─── ACTIVE NAV LINK ───────────────────────────────────────────
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase() || 'index.html';
  document.querySelectorAll('.nav-links .nav-link').forEach((link) => {
    const raw = link.getAttribute('href') || '';
    if (raw.includes('#')) return; // âncoras não contam como página ativa
    const href = raw.split('?')[0].toLowerCase();
    if (href === path || ((path === 'index.html' || path === '') && href === 'index.html')) {
      link.classList.add('is-active');
    }
  });

  // ─── SEARCH ────────────────────────────────────────────────────
  const setupSearch = (inputId, btnId) => {
    const input = document.getElementById(inputId);
    const btn   = document.getElementById(btnId);
    if (!input) return;

    const doSearch = () => {
      const q = input.value.trim().toLowerCase();
      const cards = document.querySelectorAll('.product-card');
      if (!cards.length) return;

      let visible = 0;
      cards.forEach((card) => {
        if (!q) {
          card.style.display = '';
          visible++;
          return;
        }
        const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
        const desc  = card.querySelector('.card-desc')?.textContent.toLowerCase() || '';
        const cat   = card.querySelector('.card-cat')?.textContent.toLowerCase() || '';
        const show  = title.includes(q) || desc.includes(q) || cat.includes(q);
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      document.querySelectorAll('.cat-pill').forEach((p) => p.classList.remove('active'));
      const todos = document.querySelector('.cat-pill[data-cat="todos"]');
      if (todos && !q) todos.classList.add('active');

      const empty = document.getElementById('products-empty');
      if (empty) empty.style.display = visible ? 'none' : 'block';

      const grid = document.getElementById('products-grid');
      if (grid && q) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (btn) btn.addEventListener('click', doSearch);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doSearch();
      }
    });
  };

  setupSearch('hero-search-input', 'hero-search-btn');

  // ─── PRODUCTS GRID ─────────────────────────────────────────────
  const grid = document.getElementById('products-grid');
  if (grid && typeof produtos !== 'undefined') {
    const produtosAtivos = produtos.filter((p) => p.ativo === true);

    const renderGrid = (lista) => {
      if (!lista.length) {
        grid.innerHTML = `
          <div class="empty-state" id="products-empty">
            <p>Nenhum produto nesta categoria ainda. Em breve novas reviews.</p>
          </div>`;
        return;
      }
      grid.innerHTML = lista.map(buildCard).join('');
      observeCards();
    };

    renderGrid(produtosAtivos);

    const pills = document.querySelectorAll('.cat-pill');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');

        const catId = pill.dataset.cat;
        const lista = catId === 'todos'
          ? produtosAtivos
          : produtosAtivos.filter((p) => p.categoria === catId);

        renderGrid(lista);
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Query string ?cat=
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    if (catParam && catParam !== 'todos') {
      const pill = document.querySelector(`.cat-pill[data-cat="${catParam}"]`);
      if (pill) pill.click();
    }

    // Query string ?q=
    const qParam = params.get('q');
    if (qParam) {
      const input = document.getElementById('hero-search-input');
      if (input) {
        input.value = qParam;
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      }
    }
  }

  // ─── CATEGORIES PAGE ───────────────────────────────────────────
  const catGrid = document.getElementById('categories-grid');
  if (catGrid && typeof categoriasCompletas !== 'undefined') {
    catGrid.innerHTML = categoriasCompletas.map((cat) => `
      <a href="index.html?cat=${cat.id}" class="category-card" id="cat-${cat.id}">
        <div class="cat-icon" aria-hidden="true">${cat.emoji}</div>
        <div>
          <p class="cat-name">${cat.nome}</p>
          <p class="cat-count">${cat.count} ${cat.count === 1 ? 'produto' : 'produtos'}</p>
          <p class="cat-desc">${cat.desc}</p>
        </div>
      </a>
    `).join('');
  }

  // ─── NEWSLETTER (feedback visual local) ────────────────────────
  const form = document.getElementById('newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn   = form.querySelector('button');
      if (!input?.value) return;

      const original = btn.textContent;
      btn.textContent = 'Inscrito!';
      btn.disabled = true;
      input.value = '';

      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 3500);
    });
  }

  // ─── BACK TO TOP ───────────────────────────────────────────────
  const backTopBtn = document.createElement('button');
  backTopBtn.id = 'back-to-top';
  backTopBtn.setAttribute('aria-label', 'Voltar ao topo');
  backTopBtn.innerHTML = '↑';
  document.body.appendChild(backTopBtn);

  window.addEventListener('scroll', () => {
    backTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── CARD ANIMATIONS ───────────────────────────────────────────
  function observeCards() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.product-card').forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = `opacity 0.45s ${i * 0.06}s ease, transform 0.45s ${i * 0.06}s ease`;
      observer.observe(el);
    });
  }

  // ─── MOBILE BUY BAR (reviews) ──────────────────────────────────
  if (document.querySelector('.mobile-buy-bar')) {
    document.body.classList.add('has-mobile-buy');
  }

});
