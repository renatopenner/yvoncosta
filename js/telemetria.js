/* ------------------------------------------------------------------ */
/* Telemetria Anônima Sem Cookies — Centro Espírita Yvon Costa         */
/* PennerServer Monitor (pennerserver2) — /monitor#outros              */
/*                                                                    */
/* Padrão oficial do ecossistema Penner Tech (o mesmo usado por        */
/* loja.pennertech.com.br / baixa.pennertech.com.br / viagens):        */
/* POST em /monitor/api/web-analytics/hit, sem cookies, sem IP e sem   */
/* identificação pessoal. O servidor calcula um hash anônimo curto.    */
/*                                                                    */
/* Os endpoints são tentados em ordem até um responder OK, para não    */
/* duplicar a contagem. O Cloudflare Worker antigo                     */
/* (penner-monitor-hit.renatopenner.workers.dev) foi desativado e não  */
/* resolve mais em DNS — por isso os acessos pararam em 20/11/2026.    */
/* ------------------------------------------------------------------ */
(function () {
  'use strict';

  var SITE = 'yvoncosta';

  // Ordem: o domínio Tailscale Funnel fica por último porque, quando o
  // visitante está na tailnet, o Chrome resolve o nome para o IP 100.x e
  // bloqueia por Private Network Access (CORS "local address space").
  // Os dois DuckDNS funcionam de dentro e de fora da rede.
  var ENDPOINTS = [
    'https://baixa.duckdns.org:8095/monitor/api/web-analytics/hit',
    'https://pennerflix.duckdns.org:8095/monitor/api/web-analytics/hit',
    'https://pennerserver2.tail69feb4.ts.net/monitor/api/web-analytics/hit'
  ];

  var fila = [];
  var enviando = false;

  function utmAtual() {
    try {
      var sp = new URLSearchParams(location.search);
      return sp.get('utm_source') || sp.get('origem') || sp.get('from') || sp.get('ref') || '';
    } catch (e) {
      return '';
    }
  }

  function caminhoAtual() {
    return (location.pathname || '/').replace(/\/index\.html$/, '/');
  }

  function montarPayload(ev) {
    return JSON.stringify({
      site: SITE,
      type: ev.type || 'pageview',
      path: ev.path || caminhoAtual(),
      ref: document.referrer || '',
      utm: utmAtual(),
      target: ev.target || '',
      label: ev.label || document.title || ''
    });
  }

  async function enviarUm(endpoint, corpo) {
    try {
      var ctl = new AbortController();
      var t = setTimeout(function () { ctl.abort(); }, 2800);
      var r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: corpo,
        keepalive: true,
        signal: ctl.signal
      });
      clearTimeout(t);
      return !!(r && r.ok);
    } catch (e) {
      return false;
    }
  }

  // Envia em série (um endpoint por vez) para nunca contar o mesmo evento duas vezes.
  function enfileirar(ev) {
    fila.push(ev);
    if (enviando) return;
    enviando = true;

    (async function () {
      while (fila.length) {
        var corpo = montarPayload(fila.shift());
        for (var i = 0; i < ENDPOINTS.length; i++) {
          if (await enviarUm(ENDPOINTS[i], corpo)) break;
        }
      }
      enviando = false;
    })();
  }

  window.ptTrackEvent = enfileirar;

  // 1) Pageview da página atual
  enfileirar({ type: 'pageview' });

  // 2) Cliques em botões e links (PIX, YouTube, WhatsApp, mapas, e-books, externos)
  document.addEventListener('click', function (ev) {
    var el = ev.target;
    if (!el || !el.closest) return;

    // Botão Copiar Chave PIX
    if (el.closest('#copy-pix-button, [data-pt-track="pix"]')) {
      enfileirar({ type: 'click', target: 'pix', label: 'Copiar Chave PIX' });
      return;
    }

    var a = el.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) return;

    var url;
    try { url = new URL(href, location.origin); } catch (e) { return; }
    var host = (url.hostname || '').toLowerCase();
    var rotulo = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    var mesmoHost = !host || host === (location.hostname || '').toLowerCase();

    // 2a) Download de e-book (EPUB/PDF) dentro do próprio site
    if (mesmoHost) {
      if (/\.(epub|pdf)(\?|#|$)/i.test(url.pathname)) {
        enfileirar({ type: 'download', target: 'epub', label: (url.pathname.split('/').pop() || rotulo).slice(0, 60) });
      }
      return;
    }

    // 2b) Links externos relevantes
    var dest = '';
    if (/(^|\.)youtu\.be$|(^|\.)youtube\.com$|youtube-nocookie/.test(host)) dest = 'youtube';
    else if (/wa\.me$|whatsapp/.test(host)) dest = 'whatsapp';
    else if (/waze\.com$|maps\.google|(^|\.)google\.com$|goo\.gl$/.test(host)) dest = 'maps';
    else if (/(^|\.)github\.com$|(^|\.)github\.io$/.test(host)) dest = 'github';
    else if (/pennertech\.com\.br$/.test(host)) dest = 'pennertech';
    else dest = 'externo';

    enfileirar({ type: 'click', target: dest, label: rotulo || host });
  }, true);
})();
