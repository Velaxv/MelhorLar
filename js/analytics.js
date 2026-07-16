/**
 * MelhorLar — Google Analytics 4 + eventos de afiliado
 * Só inicializa se MELHORLAR_CONFIG.gaMeasurementId estiver preenchido.
 */
(function () {
  var cfg = window.MELHORLAR_CONFIG || {};
  var id = (cfg.gaMeasurementId || '').trim();

  if (!id || id.indexOf('G-') !== 0) {
    return;
  }

  // gtag bootstrap
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', id, {
    anonymize_ip: true,
    send_page_view: true,
  });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);

  // Cliques em links Amazon (afiliado)
  if (cfg.trackAmazonClicks !== false) {
    document.addEventListener(
      'click',
      function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a') : null;
        if (!a || !a.href) return;

        var href = a.href;
        var isAmazon =
          /amazon\.com(\.br)?/i.test(href) ||
          /amzn\.to/i.test(href) ||
          /link\.amazon/i.test(href);

        if (!isAmazon) return;

        gtag('event', 'affiliate_click', {
          event_category: 'affiliate',
          event_label: href,
          link_url: href,
          link_text: (a.textContent || '').trim().slice(0, 100),
          transport_type: 'beacon',
        });
      },
      true
    );
  }
})();
