/**
 * MelhorLar — Configuração do site
 * --------------------------------
 * 1. Analytics: cole seu ID do Google Analytics 4 (ex: G-XXXXXXXXXX)
 * 2. Search Console: a verificação por meta tag fica no <head> do index.html
 *    (veja SEO-SETUP.md)
 *
 * Enquanto gaMeasurementId estiver vazio, o Analytics NÃO carrega.
 */
window.MELHORLAR_CONFIG = {
  /** Base do site no GitHub Pages (sem barra no final) */
  siteUrl: 'https://velaxv.github.io/MelhorLar',

  /**
   * Google Analytics 4 — Measurement ID
   * Como obter: https://analytics.google.com → Admin → Fluxos de dados → Web
   * Exemplo: 'G-ABC123XYZ'
   */
  gaMeasurementId: 'G-M5K3CQ7P20',

  /** Registrar cliques em links da Amazon como eventos no GA4 */
  trackAmazonClicks: true,
};
