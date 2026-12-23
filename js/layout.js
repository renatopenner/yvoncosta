// Layout unificado, responsivo e escalável — Centro Espírita Yvon Costa
// Centraliza Topbar, Navbar (desktop + mobile drawer), Rodapé e Lightbox global.
(function () {
  const NAV_ITEMS = [
    { id: "inicio", label: "Início", href: "index.html", icon: "home" },
    { id: "sobre", label: "Sobre", href: "sobre.html", icon: "history_edu" },
    { id: "horarios", label: "Horários", href: "horarios.html", icon: "schedule" },
    { id: "palestras", label: "Palestras", href: "palestras.html", icon: "play_circle" },
    { id: "eventos", label: "Eventos & Ações", href: "eventos.html", icon: "volunteer_activism" },
    { id: "livraria", label: "Livraria", href: "livraria.html", icon: "menu_book" },
    { id: "biblioteca", label: "Biblioteca", href: "biblioteca.html", icon: "auto_stories" },
    { id: "doacoes", label: "Doações & Contato", href: "doacoes.html", icon: "favorite" }
  ];

  function getActivePageId() {
    const bodyPage = document.body.getAttribute("data-page");
    if (bodyPage) return bodyPage;
    const path = window.location.pathname.split("/").pop() || "index.html";
    if (path === "" || path === "index.html") return "inicio";
    return path.replace(".html", "");
  }

  function renderHeader() {
    const headerMount = document.getElementById("site-header");
    if (!headerMount) return;
    const activeId = getActivePageId();

    const desktopLinks = NAV_ITEMS.map((item) => {
      const isActive = item.id === activeId;
      const cls = isActive
        ? "font-label-lg text-label-lg text-primary border-b-2 border-secondary pb-1 whitespace-nowrap transition-colors duration-200"
        : "font-label-lg text-label-lg text-on-surface-variant hover:text-primary border-b-2 border-transparent hover:border-secondary/40 pb-1 whitespace-nowrap transition-colors duration-200";
      return `<a href="${item.href}" class="${cls}" ${isActive ? 'aria-current="page"' : ""}>${item.label}</a>`;
    }).join("");

    const mobileLinks = NAV_ITEMS.map((item) => {
      const isActive = item.id === activeId;
      const cls = isActive
        ? "flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm"
        : "flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-primary font-label-lg text-label-lg transition-colors";
      const iconCls = isActive ? "text-secondary-fixed" : "text-secondary";
      return `
        <a href="${item.href}" class="${cls}" ${isActive ? 'aria-current="page"' : ""}>
          <span class="material-symbols-outlined text-xl ${iconCls}">${item.icon}</span>
          <span>${item.label}</span>
        </a>
      `;
    }).join("");

    headerMount.innerHTML = `
      <!-- Topbar Discreta -->
      <div class="bg-surface-container-low text-on-surface-variant border-b border-outline-variant/30">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-4 text-xs font-medium">
          <div class="flex items-center gap-1.5 text-center sm:text-left">
            <span class="material-symbols-outlined text-secondary text-base">location_on</span>
            <span>Tv. Francisco Caldeira Castelo Branco, 870 — Belém/PA</span>
          </div>
          <div class="hidden sm:flex items-center gap-1.5">
            <span class="material-symbols-outlined text-secondary text-base">schedule</span>
            <span>Centenário 1926–2026 • Atendimento, Palestras &amp; Passes</span>
          </div>
        </div>
      </div>

      <!-- Navbar Fixa Uniforme -->
      <header class="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-outline-variant/40 shadow-sm">
        <nav aria-label="Navegação Principal" class="flex justify-between items-center w-full max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
          <a href="index.html" class="flex items-center gap-3 shrink-0 group">
            <div class="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container-lowest p-0.5 border border-outline-variant/60 shadow-sm overflow-hidden transition-transform group-hover:scale-105">
              <img src="assets/img/logo.jpg" alt="Logo Centro Espírita Yvon Costa" class="w-full h-full object-contain rounded-full">
            </div>
            <div>
              <span class="block font-serif font-bold text-base sm:text-lg text-primary tracking-tight leading-none">
                Centro Espírita Yvon Costa
              </span>
              <span class="block text-[11px] text-secondary font-semibold uppercase tracking-widest mt-1">
                Centenário • 1926 – 2026
              </span>
            </div>
          </a>

          <!-- Desktop Links: todas as abas com o mesmo formato tipográfico -->
          <div class="hidden xl:flex items-center gap-5">
            ${desktopLinks}
          </div>

          <!-- Botão Menu Mobile -->
          <button id="mobile-menu-btn" type="button" aria-label="Abrir menu de navegação" aria-expanded="false"
            class="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-primary bg-surface-container-low hover:bg-surface-container transition-colors border border-outline-variant/40">
            <span id="mobile-menu-icon" class="material-symbols-outlined text-2xl">menu</span>
          </button>
        </nav>

        <!-- Drawer Mobile Responsivo -->
        <div id="mobile-menu" class="hidden xl:hidden bg-surface-container-lowest border-t border-outline-variant/40 px-4 py-4 shadow-lg max-h-[80vh] overflow-y-auto">
          <div class="flex flex-col gap-1.5">
            ${mobileLinks}
          </div>
          <div class="mt-4 pt-4 border-t border-outline-variant/30 flex items-center justify-between text-xs text-on-surface-variant px-2">
            <span>PIX (CNPJ): <strong class="text-primary">05.090.857/0001-63</strong></span>
            <a href="doacoes.html" class="text-secondary font-semibold hover:underline">Apoiar</a>
          </div>
        </div>
      </header>
    `;

    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    const icon = document.getElementById("mobile-menu-icon");
    if (btn && menu && icon) {
      btn.addEventListener("click", () => {
        const isHidden = menu.classList.toggle("hidden");
        btn.setAttribute("aria-expanded", String(!isHidden));
        icon.textContent = isHidden ? "menu" : "close";
      });
    }
  }

  function renderFooter() {
    const footerMount = document.getElementById("site-footer");
    if (!footerMount) return;
    const activeId = getActivePageId();

    const footerLinks = NAV_ITEMS.map((item) => {
      const isActive = item.id === activeId;
      const cls = isActive
        ? "text-secondary-fixed font-semibold transition-colors"
        : "text-on-primary-container hover:text-on-primary transition-colors";
      return `<a href="${item.href}" class="${cls}">${item.label}</a>`;
    }).join("");

    footerMount.innerHTML = `
      <footer class="bg-primary-container text-on-primary mt-auto">
        <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-on-primary/15">
            <div class="md:col-span-5 space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-white p-0.5 overflow-hidden shrink-0">
                  <img src="assets/img/logo.jpg" alt="Logo CEYC" class="w-full h-full object-contain rounded-full">
                </div>
                <div>
                  <span class="font-serif text-lg font-bold text-on-primary block leading-tight">Centro Espírita Yvon Costa</span>
                  <span class="text-xs text-secondary-fixed">Fundado em 11/02/1926 • Centenário</span>
                </div>
              </div>
              <p class="font-body-sm text-body-sm text-on-primary-container max-w-sm">
                Cem anos dedicados ao estudo da Doutrina Espírita, à prática da caridade e ao acolhimento fraterno em Belém do Pará.
              </p>
              <p class="font-body-sm text-body-sm text-secondary-fixed">
                Tv. Francisco Caldeira Castelo Branco, 870 — São Brás / Fátima, Belém/PA<br>
                <span class="text-xs text-on-primary-container">CNPJ / Chave PIX: 05.090.857/0001-63 (Bradesco)</span>
              </p>
            </div>

            <div class="md:col-span-4">
              <h3 class="font-label-lg text-label-lg text-on-primary mb-4">Páginas do Site</h3>
              <div class="grid grid-cols-2 gap-x-4 gap-y-2.5 font-body-sm text-body-sm">
                ${footerLinks}
              </div>
            </div>

            <div class="md:col-span-3">
              <h3 class="font-label-lg text-label-lg text-on-primary mb-4">Canais &amp; Localização</h3>
              <div class="flex items-center gap-3 mb-4">
                <a href="palestras.html" aria-label="Palestras no YouTube" class="w-10 h-10 rounded-lg bg-tertiary-container text-secondary-fixed flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors">
                  <span class="material-symbols-outlined text-xl">smart_display</span>
                </a>
                <a href="eventos.html" aria-label="Eventos e Ações Sociais" class="w-10 h-10 rounded-lg bg-tertiary-container text-secondary-fixed flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors">
                  <span class="material-symbols-outlined text-xl">photo_library</span>
                </a>
                <a href="https://maps.google.com/?q=-1.450322,-48.470949" target="_blank" rel="noopener noreferrer" aria-label="Google Maps" class="w-10 h-10 rounded-lg bg-tertiary-container text-secondary-fixed flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors">
                  <span class="material-symbols-outlined text-xl">location_on</span>
                </a>
              </div>
              <p class="text-xs text-on-primary-container leading-relaxed">
                Todas as palestras, passes e atendimentos são gratuitos e abertos ao público.
              </p>
            </div>
          </div>

          <div class="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 font-body-sm text-body-sm text-on-primary-container text-center sm:text-left">
            <p>© 2026 Centro Espírita Yvon Costa — Centenário 1926–2026. Belém, Pará.</p>
            <p class="text-secondary-fixed/90">Paz, Caridade e Instrução</p>
          </div>
        </div>
      </footer>
    `;
  }

  function ensureLightbox() {
    if (document.getElementById("global-lightbox")) return;
    const modal = document.createElement("div");
    modal.id = "global-lightbox";
    modal.className = "fixed inset-0 z-[100] hidden bg-primary/90 backdrop-blur-sm flex items-center justify-center p-4";
    modal.innerHTML = `
      <div class="relative max-w-4xl w-full bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/40">
        <button id="lightbox-close-btn" type="button" aria-label="Fechar imagem"
          class="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-primary-container/90 text-on-primary flex items-center justify-center hover:bg-secondary transition-colors shadow">
          <span class="material-symbols-outlined">close</span>
        </button>
        <div class="bg-black/95 flex items-center justify-center max-h-[78vh]">
          <img id="lightbox-img" src="" alt="" class="max-h-[78vh] w-auto object-contain">
        </div>
        <div id="lightbox-caption" class="px-5 py-3.5 text-sm text-on-surface bg-surface-container-lowest border-t border-outline-variant/30 font-medium"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    };
    document.getElementById("lightbox-close-btn").addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) close();
    });
  }

  window.abrirLightbox = function (src, caption) {
    ensureLightbox();
    const modal = document.getElementById("global-lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    img.src = src;
    img.alt = caption || "Imagem ampliada";
    cap.textContent = caption || "";
    cap.style.display = caption ? "block" : "none";
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  };

  window.copiarPix = async function (btnTextId) {
    const el = document.getElementById(btnTextId || "copy-pix-text");
    try {
      await navigator.clipboard.writeText("05.090.857/0001-63");
    } catch (_) {}
    if (el) {
      const orig = el.textContent;
      el.textContent = "Chave Copiada!";
      setTimeout(() => {
        el.textContent = orig;
      }, 2500);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
  });
})();
