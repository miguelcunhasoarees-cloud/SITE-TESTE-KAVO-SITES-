const WHATSAPP_NUMBER = "5511999999999";

const SITES_FOR_SALE = [
  {
    id: "finflow-saas",
    num: "01",
    shortTitle: "FinFlow",
    name: "FinFlow — Landing Page SaaS B2B",
    category: "SaaS",
    categoryLabel: "SaaS & Finanças",
    domain: "finflow.app.br",
    priceValue: 1890,
    oldPrice: "R$ 2.600",
    stack: "Next.js • Tailwind • SEO",
    summary:
      "Estrutura de alta conversão para startups e plataformas B2B, com calculadora de planos, FAQ interativo e captura de leads.",
    includes: ["Código completo", "Tabela de planos", "Dark/Light", "Deploy grátis"],
    previewBg: "linear-gradient(135deg, #0b172a 0%, #0f292e 100%)",
    ctaBg: "#34d399",
    ctaColor: "#042217",
    miniBrand: "FinFlow",
    miniTag: "SaaS B2B",
    miniHeadline: "Controle o caixa da sua empresa em tempo real.",
    miniSub: "Conciliação bancária automática e projeção de lucro em 1 clique.",
    miniCta: "Testar 14 dias grátis",
    miniWidget: `
      <div class="mini-stat-row"><span>Receita mensal</span><strong>+R$ 84.200</strong></div>
      <div class="mini-bars" aria-hidden="true">
        <span style="height: 38%"></span><span style="height: 55%"></span>
        <span style="height: 48%"></span><span style="height: 76%"></span>
        <span class="hot" style="height: 95%"></span>
      </div>
      <div class="mini-stat-row"><span>Conversão</span><strong>+32,4%</strong></div>
    `,
    photoSvg: `
      <svg viewBox="0 0 180 120" width="100%" aria-hidden="true">
        <rect x="6" y="8" width="168" height="24" rx="6" fill="rgba(255,255,255,0.08)"/>
        <text x="14" y="24" fill="#94a3b8" font-size="9" font-family="monospace">MRR</text>
        <text x="164" y="24" text-anchor="end" fill="#34d399" font-size="10" font-weight="700" font-family="monospace">+R$ 84,2k</text>
        <polyline points="12,96 42,82 72,88 104,58 136,46 168,28" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
        <circle cx="168" cy="28" r="4" fill="#34d399"/>
        <rect x="12" y="104" width="46" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>
        <rect x="66" y="104" width="46" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
        <rect x="120" y="104" width="48" height="8" rx="4" fill="rgba(52,211,153,0.45)"/>
      </svg>
    `
  },
  {
    id: "cafe-origem",
    num: "02",
    shortTitle: "Café Origem",
    name: "Café Origem — Loja Boutique",
    category: "E-commerce",
    categoryLabel: "E-commerce",
    domain: "cafeorigem.store",
    priceValue: 2290,
    oldPrice: "R$ 3.100",
    stack: "React • Carrinho • Pix",
    summary:
      "Vitrine enxuta para marcas autorais e clubes de assinatura. Carrinho lateral rápido, filtro de produtos e checkout sem mensalidade.",
    includes: ["Carrinho lateral", "Cadastro JSON", "Checkout Pix/Whats", "Alta velocidade"],
    previewBg: "linear-gradient(135deg, #231812 0%, #3d271c 100%)",
    ctaBg: "#f59e0b",
    ctaColor: "#1f1305",
    miniBrand: "ORIGEM.",
    miniTag: "Torra Artesanal",
    miniHeadline: "Grãos especiais colhidos na Serra da Mantiqueira.",
    miniSub: "Assinatura mensal ou compra avulsa com frete expresso para todo Brasil.",
    miniCta: "Ver assinatura →",
    miniWidget: `
      <div class="mini-stat-row"><span>Microlote 250g</span><strong>R$ 54,00</strong></div>
      <div class="mini-stat-row"><span>Notas</span><span>Caramelo &amp; Cacau</span></div>
      <div class="mini-stat-row"><span>Sacola</span><strong>2 itens ✓</strong></div>
    `,
    photoSvg: `
      <svg viewBox="0 0 180 120" width="100%" aria-hidden="true">
        <rect x="16" y="12" width="66" height="96" rx="10" fill="#78350f" stroke="#f59e0b" stroke-width="1.5"/>
        <rect x="26" y="28" width="46" height="36" rx="4" fill="#fef3c7"/>
        <text x="49" y="45" text-anchor="middle" fill="#451a03" font-size="8" font-weight="700">ORIGEM</text>
        <text x="49" y="56" text-anchor="middle" fill="#92400e" font-size="6">250g • ARABICA</text>
        <rect x="94" y="16" width="74" height="28" rx="6" fill="rgba(255,255,255,0.08)"/>
        <text x="102" y="34" fill="#fde68a" font-size="9" font-weight="700" font-family="monospace">R$ 54,00</text>
        <rect x="94" y="52" width="74" height="22" rx="6" fill="rgba(255,255,255,0.06)"/>
        <text x="102" y="66" fill="#e7e5e4" font-size="8">Torra Média ✓</text>
        <rect x="94" y="82" width="74" height="22" rx="6" fill="#f59e0b"/>
        <text x="131" y="96" text-anchor="middle" fill="#1f1305" font-size="8" font-weight="700">Adicionar</text>
      </svg>
    `
  },
  {
    id: "odonto-zen",
    num: "03",
    shortTitle: "Odonto Zen",
    name: "Odonto Zen — Clínica Premium",
    category: "Serviços",
    categoryLabel: "Saúde & Estética",
    domain: "odontozen.com.br",
    priceValue: 1490,
    oldPrice: "R$ 2.100",
    stack: "HTML5 • CSS Grid • SEO Local",
    summary:
      "Site institucional pensado para clínicas odontológicas, médicas ou estéticas que precisam gerar agendamentos diários no WhatsApp.",
    includes: ["Botão WhatsApp", "Mapa & horários", "Provas sociais", "100% editável"],
    previewBg: "linear-gradient(135deg, #0f1e36 0%, #1d3557 100%)",
    ctaBg: "#60a5fa",
    ctaColor: "#061529",
    miniBrand: "OdontoZen",
    miniTag: "★ 4.9 no Google",
    miniHeadline: "Sorrisos naturais com tecnologia digital 3D.",
    miniSub: "Avaliação completa com escaneamento intraoral sem desconforto.",
    miniCta: "Agendar avaliação",
    miniWidget: `
      <div class="mini-stat-row"><span>Próximo horário</span><strong>Hoje, 15h30</strong></div>
      <div class="mini-stat-row"><span>Especialidades</span><span>Implantes • Lentes</span></div>
      <div class="mini-stat-row"><span>Pacientes</span><strong>+2.400 atendidos</strong></div>
    `,
    photoSvg: `
      <svg viewBox="0 0 180 120" width="100%" aria-hidden="true">
        <rect x="10" y="10" width="160" height="44" rx="8" fill="rgba(96,165,250,0.16)" stroke="rgba(96,165,250,0.4)"/>
        <circle cx="32" cy="32" r="12" fill="#60a5fa"/>
        <text x="52" y="29" fill="#f8fafc" font-size="9" font-weight="700">Dra. Camila Duarte</text>
        <text x="52" y="42" fill="#bfdbfe" font-size="7.5">CRO-SP • ★ 4.9 (320 avaliações)</text>
        <rect x="10" y="62" width="76" height="46" rx="8" fill="rgba(255,255,255,0.07)"/>
        <text x="18" y="81" fill="#93c5fd" font-size="8" font-weight="700">Hoje</text>
        <text x="18" y="96" fill="#f8fafc" font-size="10" font-family="monospace">15:30</text>
        <rect x="94" y="62" width="76" height="46" rx="8" fill="#60a5fa"/>
        <text x="132" y="88" text-anchor="middle" fill="#061529" font-size="9" font-weight="700">Agendar</text>
      </svg>
    `
  },
  {
    id: "studio-arq",
    num: "04",
    shortTitle: "Kubo Arq",
    name: "Kubo Arq — Portfólio de Arquitetura",
    category: "Portfólio",
    categoryLabel: "Arquitetura & Design",
    domain: "kuboarquitetura.com",
    priceValue: 1690,
    oldPrice: "R$ 2.400",
    stack: "Astro • Galeria Lightbox",
    summary:
      "Layout editorial minimalista para arquitetos, fotógrafos e estúdios criativos exibirem projetos em tela cheia com elegância.",
    includes: ["Galeria rápida", "Página de obra", "Formulário briefing", "Suporte 7 dias"],
    previewBg: "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
    ctaBg: "#f4f4f5",
    ctaColor: "#09090b",
    miniBrand: "KUBO/ARQ",
    miniTag: "Residencial & Comercial",
    miniHeadline: "Espaços atemporais desenhados para luz natural.",
    miniSub: "Projetos autorais em São Paulo, Curitiba e Florianópolis.",
    miniCta: "Explorar obras",
    miniWidget: `
      <div class="mini-stat-row"><span>Casa Pinheiros</span><strong>340 m²</strong></div>
      <div class="mini-stat-row"><span>Premiação</span><span>ArchDaily 2026</span></div>
      <div class="mini-stat-row"><span>Orçamentos</span><strong>Abertos ✓</strong></div>
    `,
    photoSvg: `
      <svg viewBox="0 0 180 120" width="100%" aria-hidden="true">
        <polygon points="18,92 18,46 68,22 118,46 118,92" fill="rgba(255,255,255,0.09)" stroke="#e4e4e7" stroke-width="1.5"/>
        <rect x="44" y="54" width="26" height="38" fill="#18181b" stroke="#a1a1aa"/>
        <rect x="82" y="54" width="22" height="18" fill="#fde047" opacity="0.7"/>
        <rect x="128" y="22" width="42" height="32" rx="4" fill="rgba(255,255,255,0.08)"/>
        <rect x="128" y="60" width="42" height="32" rx="4" fill="rgba(255,255,255,0.14)"/>
        <text x="18" y="109" fill="#d4d4d8" font-size="8" font-family="monospace">CASA PINHEIROS • 340M²</text>
      </svg>
    `
  },
  {
    id: "veloz-fit",
    num: "05",
    shortTitle: "Veloz Fit",
    name: "Veloz Fit — Academia & Personal",
    category: "Serviços",
    categoryLabel: "Fitness & Saúde",
    domain: "velozfit.club",
    priceValue: 1350,
    oldPrice: "R$ 1.900",
    stack: "HTML5 • Grade Horários • Pix",
    summary:
      "Landing page energética para estúdios de treino funcional, box de crossfit e consultorias esportivas venderem planos recorrentes.",
    includes: ["Grade de aulas", "Planos mensais", "Pass livre 7 dias", "Responsivo"],
    previewBg: "linear-gradient(135deg, #1b0f14 0%, #3b1322 100%)",
    ctaBg: "#fb7185",
    ctaColor: "#25060f",
    miniBrand: "VELOZ/FIT",
    miniTag: "Treino Híbrido",
    miniHeadline: "Treine com método, acompanhamento e resultado real.",
    miniSub: "Turmas reduzidas e planilha personalizada direto no celular.",
    miniCta: "Resgatar 7 dias grátis",
    miniWidget: `
      <div class="mini-stat-row"><span>Plano Black</span><strong>R$ 189/mês</strong></div>
      <div class="mini-stat-row"><span>Aulas hoje</span><span>07h • 18h • 20h</span></div>
      <div class="mini-stat-row"><span>Vagas semana</span><strong>6 restantes</strong></div>
    `,
    photoSvg: `
      <svg viewBox="0 0 180 120" width="100%" aria-hidden="true">
        <rect x="10" y="12" width="160" height="30" rx="7" fill="rgba(251,113,133,0.18)" stroke="#fb7185"/>
        <text x="20" y="31" fill="#fff1f2" font-size="9.5" font-weight="700">DESAFIO 30 DIAS • VAGAS ABERTAS</text>
        <rect x="10" y="50" width="50" height="56" rx="8" fill="rgba(255,255,255,0.08)"/>
        <text x="35" y="74" text-anchor="middle" fill="#fda4af" font-size="8">START</text>
        <text x="35" y="92" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="monospace">R$129</text>
        <rect x="65" y="50" width="50" height="56" rx="8" fill="#fb7185"/>
        <text x="90" y="74" text-anchor="middle" fill="#25060f" font-size="8" font-weight="700">PRO</text>
        <text x="90" y="92" text-anchor="middle" fill="#25060f" font-size="10" font-weight="700" font-family="monospace">R$189</text>
        <rect x="120" y="50" width="50" height="56" rx="8" fill="rgba(255,255,255,0.08)"/>
        <text x="145" y="74" text-anchor="middle" fill="#fda4af" font-size="8">VIP</text>
        <text x="145" y="92" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="monospace">R$299</text>
      </svg>
    `
  },
  {
    id: "sabor-brasa",
    num: "06",
    shortTitle: "Sabor & Brasa",
    name: "Sabor & Brasa — Cardápio & Delivery",
    category: "E-commerce",
    categoryLabel: "Gastronomia",
    domain: "saborebrasa.com.br",
    priceValue: 1590,
    oldPrice: "R$ 2.200",
    stack: "JS Puro • Pedido WhatsApp",
    summary:
      "Site e cardápio digital sem taxa de aplicativo: o cliente escolhe os pratos, calcula o total e envia o pedido pronto no seu WhatsApp.",
    includes: ["Cardápio por categoria", "Sem comissão app", "Reserva de mesa", "QR Code mesa"],
    previewBg: "linear-gradient(135deg, #1c120c 0%, #3b2010 100%)",
    ctaBg: "#fb923c",
    ctaColor: "#240e02",
    miniBrand: "BRASA.",
    miniTag: "Aberto até 23h30",
    miniHeadline: "Parrilla artesanal e burgers defumados na hora.",
    miniSub: "Peça direto pelo site sem taxa extra e ganhe entrega prioritária.",
    miniCta: "Ver cardápio completo",
    miniWidget: `
      <div class="mini-stat-row"><span>Combo Brasa</span><strong>R$ 48,90</strong></div>
      <div class="mini-stat-row"><span>Tempo médio</span><span>25–35 min</span></div>
      <div class="mini-stat-row"><span>Pedido direto</span><strong>0% de taxa</strong></div>
    `,
    photoSvg: `
      <svg viewBox="0 0 180 120" width="100%" aria-hidden="true">
        <circle cx="48" cy="58" r="34" fill="#9a3412" stroke="#fb923c" stroke-width="2"/>
        <circle cx="48" cy="58" r="24" fill="#f97316" opacity="0.85"/>
        <circle cx="40" cy="52" r="5" fill="#fef08a"/>
        <circle cx="56" cy="64" r="6" fill="#fef08a"/>
        <rect x="92" y="18" width="78" height="26" rx="7" fill="rgba(255,255,255,0.08)"/>
        <text x="100" y="35" fill="#fed7aa" font-size="8.5" font-weight="700">Smash Duplo • R$38</text>
        <rect x="92" y="50" width="78" height="26" rx="7" fill="rgba(255,255,255,0.08)"/>
        <text x="100" y="67" fill="#fed7aa" font-size="8.5" font-weight="700">Costela 12h • R$64</text>
        <rect x="92" y="82" width="78" height="22" rx="7" fill="#fb923c"/>
        <text x="131" y="96" text-anchor="middle" fill="#240e02" font-size="8" font-weight="700">Pedir no Whats</text>
      </svg>
    `
  }
];

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  });
}

let activeSiteId = SITES_FOR_SALE[0].id;
let activeCategory = "Todos";
let viewportMode = "desktop";

const tabsEl = document.querySelector(".site-tabs");
const availableCountEl = document.getElementById("available-count");
const catalogCountBadgeEl = document.getElementById("catalog-count-badge");
const previewDomainEl = document.getElementById("preview-domain");
const previewDeviceEl = document.getElementById("preview-device");
const siteCategoryEl = document.getElementById("site-category");
const siteStackEl = document.getElementById("site-stack");
const siteNameEl = document.getElementById("site-name");
const siteOldPriceEl = document.getElementById("site-old-price");
const sitePriceEl = document.getElementById("site-price");
const siteSummaryEl = document.getElementById("site-summary");
const siteIncludesEl = document.getElementById("site-includes");
const whatsappDirectLink = document.getElementById("whatsapp-direct-link");

const inlineBuyBtn = document.getElementById("inline-buy-btn");
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIconEl = document.getElementById("theme-icon");
const themeLabelEl = document.getElementById("theme-label");

// Parte 2: Catálogo
const catalogFiltersEl = document.querySelector(".catalog-filters");
const catalogGridEl = document.getElementById("catalog-grid");

// Lightbox
const lightboxModal = document.getElementById("lightbox-modal");
const lightboxCloseBtn = document.getElementById("lightbox-close");
const lightboxCategoryEl = document.getElementById("lightbox-category");
const lightboxTitleEl = document.getElementById("lightbox-title");
const lightboxOldPriceEl = document.getElementById("lightbox-old-price");
const lightboxPriceEl = document.getElementById("lightbox-price");
const lightboxFrameEl = document.getElementById("lightbox-frame");
const lightboxDescEl = document.getElementById("lightbox-desc");
const lightboxBuyBtn = document.getElementById("lightbox-buy-btn");
let lightboxSiteId = SITES_FOR_SALE[0].id;

// Modal de proposta
const modalEl = document.getElementById("proposal-modal");
const modalCloseBtn = document.getElementById("modal-close");
const checklistEl = document.getElementById("modal-checklist");
const modalTotalEl = document.getElementById("modal-total-value");
const modalDiscountEl = document.getElementById("modal-discount-note");
const proposalForm = document.getElementById("proposal-form");
const formNameInput = document.getElementById("form-name");
const formNotesInput = document.getElementById("form-notes");
const copyBtn = document.getElementById("copy-proposal");
const copyFeedbackEl = document.getElementById("copy-feedback");

function getActiveSite() {
  return SITES_FOR_SALE.find((s) => s.id === activeSiteId) || SITES_FOR_SALE[0];
}

function buildWhatsAppUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

// ============================================================
// PARTE 1: VITRINE DA PRIMEIRA DOBRA (4 destaques principais)
// ============================================================
function renderTabs() {
  tabsEl.innerHTML = "";
  SITES_FOR_SALE.slice(0, 4).forEach((site) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "site-tab";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(site.id === activeSiteId));
    btn.innerHTML = `
      <span class="site-tab-num">${site.num}</span>
      <span class="site-tab-name">${site.shortTitle}</span>
      <span class="site-tab-price">${formatBRL(site.priceValue)}</span>
    `;
    btn.addEventListener("click", () => {
      activeSiteId = site.id;
      renderTabs();
      renderShowcase();
    });
    tabsEl.appendChild(btn);
  });
}

function renderShowcase() {
  const site = getActiveSite();

  previewDomainEl.textContent = site.domain;
  siteCategoryEl.textContent = site.categoryLabel;
  siteStackEl.textContent = site.stack;
  siteNameEl.textContent = site.name;
  siteOldPriceEl.textContent = site.oldPrice;
  sitePriceEl.textContent = formatBRL(site.priceValue);
  siteSummaryEl.textContent = site.summary;

  siteIncludesEl.innerHTML = site.includes
    .map((item) => `<span class="include-pill">✓ ${item}</span>`)
    .join("");

  previewDeviceEl.classList.toggle("is-mobile", viewportMode === "mobile");
  previewDeviceEl.innerHTML = `
    <div class="mini-site" style="background: ${site.previewBg};">
      <div class="mini-nav">
        <span class="mini-brand">${site.miniBrand}</span>
        <span class="mini-pill">${site.miniTag}</span>
      </div>
      <div class="mini-body">
        <div>
          <h3 class="mini-headline">${site.miniHeadline}</h3>
          <p class="mini-sub">${site.miniSub}</p>
          <span class="mini-cta" style="background: ${site.ctaBg}; color: ${site.ctaColor};">
            ${site.miniCta}
          </span>
        </div>
        <div class="mini-widget">
          ${site.miniWidget}
        </div>
      </div>
    </div>
  `;

  whatsappDirectLink.href = buildWhatsAppUrl(
    `Olá! Vi seu portfólio de sites à venda e tenho interesse no projeto "${site.name}" (${formatBRL(site.priceValue)}).`
  );
}

// ============================================================
// PARTE 2: GALERIA COMPLETA DE SITES DISPONÍVEIS
// ============================================================
function renderCatalogFilters() {
  const categories = ["Todos", ...new Set(SITES_FOR_SALE.map((s) => s.category))];
  catalogFiltersEl.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill" + (cat === activeCategory ? " is-active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCatalogFilters();
      renderCatalogGrid();
    });
    catalogFiltersEl.appendChild(btn);
  });
}

function buildPhotoHtml(site) {
  return `
    <div class="photo-canvas" style="background: ${site.previewBg};">
      <div class="photo-mockup-top">
        <span class="mini-brand">${site.miniBrand}</span>
        <span class="mini-pill">${site.miniTag}</span>
      </div>
      <div class="photo-mockup-grid">
        <div>
          <h4 class="photo-mockup-title">${site.miniHeadline}</h4>
          <p class="photo-mockup-text">${site.miniSub}</p>
          <span class="photo-mockup-btn" style="background: ${site.ctaBg}; color: ${site.ctaColor};">
            ${site.miniCta}
          </span>
        </div>
        <div class="photo-art">
          ${site.photoSvg}
        </div>
      </div>
    </div>
  `;
}

function renderCatalogGrid() {
  const list =
    activeCategory === "Todos"
      ? SITES_FOR_SALE
      : SITES_FOR_SALE.filter((s) => s.category === activeCategory);

  catalogGridEl.innerHTML = "";

  list.forEach((site) => {
    const card = document.createElement("article");
    card.className = "catalog-card";

    card.innerHTML = `
      <div class="site-photo-wrap" role="button" tabindex="0" aria-label="Ampliar prévia de ${site.name}">
        <div class="site-photo-browser">
          <div class="photo-chrome">
            <div class="photo-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="photo-domain">${site.domain}</span>
          </div>
          ${buildPhotoHtml(site)}
        </div>
        <span class="photo-zoom-hint">Ampliar prévia ⤢</span>
      </div>

      <div class="catalog-card-body">
        <div class="card-head">
          <div>
            <div class="card-badges">
              <span class="cat-badge">${site.categoryLabel}</span>
              <span class="stack-text">${site.stack}</span>
            </div>
            <h3 class="site-name">${site.name}</h3>
          </div>
          <div class="price-block">
            <span class="price-old">${site.oldPrice}</span>
            <strong class="price-current">${formatBRL(site.priceValue)}</strong>
          </div>
        </div>

        <p class="site-summary">${site.summary}</p>

        <div class="deliverables-pills">
          ${site.includes.slice(0, 3).map((item) => `<span class="include-pill">✓ ${item}</span>`).join("")}
        </div>

        <div class="catalog-card-actions">
          <button type="button" class="btn btn-secondary btn-sm js-zoom-btn">
            Ver foto maior
          </button>
          <button type="button" class="btn btn-primary btn-sm js-buy-btn">
            Quero este →
          </button>
        </div>
      </div>
    `;

    const photoWrap = card.querySelector(".site-photo-wrap");
    const zoomBtn = card.querySelector(".js-zoom-btn");
    const buyBtn = card.querySelector(".js-buy-btn");

    photoWrap.addEventListener("click", () => openLightbox(site.id));
    photoWrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(site.id);
      }
    });
    zoomBtn.addEventListener("click", () => openLightbox(site.id));
    buyBtn.addEventListener("click", () => openModal("single", site.id));

    catalogGridEl.appendChild(card);
  });
}

function openLightbox(siteId) {
  const site = SITES_FOR_SALE.find((s) => s.id === siteId) || SITES_FOR_SALE[0];
  lightboxSiteId = site.id;
  lightboxCategoryEl.textContent = `${site.categoryLabel} • ${site.stack}`;
  lightboxTitleEl.textContent = site.name;
  lightboxOldPriceEl.textContent = site.oldPrice;
  lightboxPriceEl.textContent = formatBRL(site.priceValue);
  lightboxFrameEl.innerHTML = `
    <div class="photo-chrome">
      <div class="photo-dots" aria-hidden="true"><span></span><span></span><span></span></div>
      <span class="photo-domain">${site.domain}</span>
    </div>
    ${buildPhotoHtml(site)}
  `;
  lightboxDescEl.textContent = site.summary;
  lightboxModal.hidden = false;
}

function closeLightbox() {
  lightboxModal.hidden = true;
}

lightboxCloseBtn.addEventListener("click", closeLightbox);
lightboxModal.addEventListener("click", (e) => {
  if (e.target === lightboxModal) closeLightbox();
});
lightboxBuyBtn.addEventListener("click", () => {
  closeLightbox();
  openModal("single", lightboxSiteId);
});

// Troca Desktop / Mobile dentro da prévia da 1ª dobra
document.querySelectorAll(".vp-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    viewportMode = btn.dataset.vp;
    document.querySelectorAll(".vp-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.vp === viewportMode);
    });
    renderShowcase();
  });
});

// Alternar Tema Claro/Escuro + Fundo Topográfico
const topoThemeCallbacks = [];

themeToggleBtn.addEventListener("click", () => {
  const html = document.documentElement;
  const nextTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", nextTheme);
  themeIconEl.textContent = nextTheme === "dark" ? "☀" : "☾";
  themeLabelEl.textContent = nextTheme === "dark" ? "Claro" : "Escuro";
  topoThemeCallbacks.forEach((fn) => fn(nextTheme));
});

// Modal & Calculadora de Pacote
function renderChecklist(preselectedIds) {
  checklistEl.innerHTML = "";
  SITES_FOR_SALE.forEach((site) => {
    const label = document.createElement("label");
    label.className = "check-item";
    const checked = preselectedIds.includes(site.id);
    label.innerHTML = `
      <span class="check-left">
        <input type="checkbox" value="${site.id}" ${checked ? "checked" : ""} />
        <span>${site.shortTitle} — ${site.categoryLabel}</span>
      </span>
      <span class="check-price">${formatBRL(site.priceValue)}</span>
    `;
    label.querySelector("input").addEventListener("change", updateModalTotals);
    checklistEl.appendChild(label);
  });
  updateModalTotals();
}

function getSelectedSitesFromModal() {
  const checkedIds = Array.from(checklistEl.querySelectorAll("input:checked")).map((i) => i.value);
  return SITES_FOR_SALE.filter((s) => checkedIds.includes(s.id));
}

function updateModalTotals() {
  const selected = getSelectedSitesFromModal();
  const subtotal = selected.reduce((acc, s) => acc + s.priceValue, 0);
  const hasBundleDiscount = selected.length >= 2;
  const total = hasBundleDiscount ? Math.round(subtotal * 0.85) : subtotal;

  modalTotalEl.textContent = formatBRL(total);
  modalDiscountEl.textContent = hasBundleDiscount
    ? `Desconto de 15% aplicado (-${formatBRL(subtotal - total)})`
    : selected.length === 1
      ? "Adicione +1 site para 15% de desconto"
      : "Selecione ao menos 1 projeto";
}

function openModal(mode, explicitSiteId) {
  const targetId = explicitSiteId || activeSiteId;
  const ids = mode === "bundle" ? SITES_FOR_SALE.map((s) => s.id) : [targetId];
  renderChecklist(ids);
  copyFeedbackEl.textContent = "";
  modalEl.hidden = false;
  formNameInput.focus();
}

function closeModal() {
  modalEl.hidden = true;
}

function buildProposalText() {
  const selected = getSelectedSitesFromModal();
  const buyer = formNameInput.value.trim() || "Visitante";
  const notes = formNotesInput.value.trim();

  if (selected.length === 0) {
    return `Olá! Me chamo ${buyer} e gostaria de conversar sobre seus sites à venda.`;
  }

  const names = selected.map((s) => s.shortTitle).join(", ");
  const subtotal = selected.reduce((acc, s) => acc + s.priceValue, 0);
  const total = selected.length >= 2 ? Math.round(subtotal * 0.85) : subtotal;

  let msg = `Olá! Me chamo ${buyer} e tenho interesse em adquirir: ${names} (Total estimado: ${formatBRL(total)}).`;
  if (notes) {
    msg += ` Observação: ${notes}`;
  }
  return msg;
}

inlineBuyBtn.addEventListener("click", () => openModal("single"));
document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.openModal));
});

modalCloseBtn.addEventListener("click", closeModal);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!modalEl.hidden) closeModal();
    if (!lightboxModal.hidden) closeLightbox();
  }
});

proposalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  window.open(buildWhatsAppUrl(buildProposalText()), "_blank", "noopener,noreferrer");
});

copyBtn.addEventListener("click", async () => {
  const text = buildProposalText();
  try {
    await navigator.clipboard.writeText(text);
    copyFeedbackEl.textContent = "Proposta copiada!";
  } catch {
    copyFeedbackEl.textContent = text;
  }
});

// ============================================================
// BOTÃO DESLIZE PARA CONFIRMAR (upw-btn-slide -> #catalogo)
// ============================================================
(function initSlideButtons() {
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".upw-btn-slide").forEach(function (btn) {
    if (btn.dataset.upwOn) return;
    btn.dataset.upwOn = "1";
    var knob = btn.querySelector(".upw-btn-slide__knob");
    var text = btn.querySelector(".upw-btn-slide__text");
    var long = text.textContent;
    var live = document.createElement("span");
    var x = 0, v = 0, max = 0, raf = 0, last = 0, upAt = 0, end = false, ok = false, pass = false, drag;
    live.className = "upw-btn-slide-sr";
    live.setAttribute("role", "status");
    btn.after(live);

    function measure() {
      max = Math.max(0, btn.clientWidth - knob.offsetWidth - 2 * knob.offsetLeft);
    }
    function paint() {
      btn.style.setProperty("--upw-x", x + "px");
      btn.style.setProperty("--upw-p", max ? x / max : 0);
    }
    function go(vel) {
      cancelAnimationFrame(raf);
      v = vel || 0;
      last = 0;
      raf = requestAnimationFrame(tick);
    }
    function tick(t) {
      var h = Math.min(0.032, last ? (t - last) / 1000 : 0.016) / 4;
      last = t;
      for (var i = 0; i < 4; i++) {
        v += end ? 4200 * h : (-110 * x - (still ? 21 : 13) * v) * h;
        x += v * h;
        if (x < 0) {
          x = 0;
          v *= still ? 0 : -0.42;
        }
        if (x >= max && max) {
          x = max;
          v *= still ? 0 : -0.18;
          end = true;
          win();
        }
      }
      if (Math.abs(v) < 14 && (end ? x > max - 0.6 : x < 0.6)) {
        x = end ? max : 0;
        raf = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
      paint();
    }
    function finish(vel) {
      if (end) return;
      measure();
      end = true;
      btn.classList.remove("is-grab");
      go(vel > 0 ? vel : 0);
    }
    function win() {
      if (ok) return;
      ok = true;
      btn.classList.add("is-done");
      live.textContent = btn.querySelector(".upw-btn-slide__done").textContent;
      var href = btn.getAttribute("href");
      var real = href && href !== "#";
      if (real) {
        setTimeout(function () {
          if (href.charAt(0) === "#") {
            var target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: "smooth" });
          } else {
            pass = true;
            btn.click();
            pass = false;
          }
        }, 700);
      }
      setTimeout(reset, real ? 2600 : 2600);
    }
    function reset() {
      end = ok = false;
      btn.classList.remove("is-done");
      live.textContent = "";
      go(0);
    }
    function release(vel, tap) {
      btn.classList.remove("is-grab");
      if (x > max * 0.85 || (x > max * 0.45 && vel > 900)) finish(vel);
      else go(tap ? (still ? 420 : 760) : vel);
    }

    btn.addEventListener("pointerdown", function (e) {
      if (end || e.button) return;
      cancelAnimationFrame(raf);
      raf = 0;
      measure();
      drag = { id: e.pointerId, sx: e.clientX, x0: e.clientX - x, lx: e.clientX, lt: e.timeStamp, v: 0 };
      btn.setPointerCapture(e.pointerId);
      btn.classList.add("is-grab");
    });
    btn.addEventListener("pointermove", function (e) {
      var d = drag, dt;
      if (!d || e.pointerId != d.id || (!d.moved && Math.abs(e.clientX - d.sx) < 5)) return;
      d.moved = true;
      dt = e.timeStamp - d.lt;
      if (dt > 0) d.v = (0.6 * (e.clientX - d.lx)) / dt * 1000 + 0.4 * d.v;
      d.lx = e.clientX;
      d.lt = e.timeStamp;
      x = Math.max(0, Math.min(max, e.clientX - d.x0));
      paint();
      if (x >= max) up(e);
    });
    function up(e) {
      var d = drag;
      if (!d || e.pointerId != d.id) return;
      drag = null;
      upAt = Date.now();
      if (e.type === "pointercancel") {
        btn.classList.remove("is-grab");
        go(0);
      } else {
        release(e.timeStamp - d.lt > 90 ? 0 : d.v, !d.moved);
      }
    }
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointercancel", up);
    btn.addEventListener("keydown", function (e) {
      if (/^(Enter| |ArrowRight)$/.test(e.key)) {
        e.preventDefault();
        finish(0);
      }
    });
    btn.addEventListener("click", function (e) {
      if (pass) return;
      e.preventDefault();
      e.stopPropagation();
      if (!drag && Date.now() - upAt > 800) finish(0);
    });
    function fit() {
      measure();
      text.textContent = long;
      if (text.scrollWidth > text.clientWidth) text.textContent = text.getAttribute("data-short") || long;
      if (!raf && !drag) {
        x = ok ? max : 0;
        paint();
      }
    }
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(btn);
  });
})();

// ============================================================
// FUNDO MAPA TOPOGRÁFICO (WebGL + Reserva CSS, sincronizado com tema)
// ============================================================
(function initTopoBackground() {
  var THEMES = {
    dark: { paper: "#0d1110", ink: "#cde9dc", accent: "#34d399", opacity: 1.15, veil: 0.48 },
    light: { paper: "#f3efe6", ink: "#2b2a26", accent: "#c2410c", opacity: 1.0, veil: 0.55 }
  };

  var CONFIG = {
    lines: 22,
    scale: 1.5,
    speed: 1,
    lineWidth: 1,
    hill: 1,
    hillSize: 1,
    pulse: 1,
    relief: 0.6,
    grid: 120,
    label: true,
    quality: 0.75
  };

  var FRAG = [
    "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif",
    "uniform vec2 uR;uniform float uT,uU,uPx;uniform vec3 uPa,uIn,uAc;uniform vec4 uH,uK,uS,uP[4];",
    "vec2 hs(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.xx+a.yz)*a.zy)*2.-1.;}",
    "float gn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),o=vec2(1,0);",
    " return mix(mix(dot(hs(i),f),dot(hs(i+o),f-o),u.x),mix(dot(hs(i+o.yx),f-o.yx),dot(hs(i+1.),f-1.),u.x),u.y);}",
    "vec2 ring(vec2 q){vec2 s=vec2(0);for(int i=0;i<4;i++)if(uP[i].w>0.){float r=length(q-uP[i].xy)-uP[i].z;",
    " s+=uP[i].w*vec2(exp(-r*r*(r>0.?900.:45.)),clamp(uPx*.8+.5-abs(r)*uU,0.,1.)+clamp(uPx*.5+.5-abs(r+.035)*uU,0.,.35));}return s;}",
    "float H(vec2 q,float k){vec2 p=q*uK.y,d=q-uH.xy;float t=uT;p+=.28*vec2(sin(p.y*1.3+t*.09),cos(p.x*1.1-t*.07));",
    " return gn(p+t*vec2(.03,.012))*.7+gn(p*2.1+t*vec2(-.022,.03)+7.3)*.24+gn(p*4.3+t*vec2(.04,-.02)+2.9)*.07+uH.z*exp(-dot(d,d)/(uH.w*uH.w))+k*.16;}",
    "void main(){vec2 c0=gl_FragCoord.xy,uv=c0/uR,q=(c0-.5*uR)/uU,g,pr=ring(q);float f=H(q,pr.x)*uK.x;",
    "#ifdef DV",
    " g=vec2(dFdx(f),dFdy(f));",
    "#else",
    " vec2 e=vec2(1./uU,0);g=vec2(H(q+e,ring(q+e).x),H(q+e.yx,ring(q+e.yx).x))*uK.x-f;",
    "#endif",
    " vec2 hv=.5*uR/uPx,dv=(c0-.5*uR)/uPx/vec2(min(hv.x*1.05,560.),min(hv.y*.6,300.));",
    " float k=min(pr.x,1.),w=max(length(g),1e-4),lw=uS.x*uPx*(1.+k*.6),vl=uK.z*(1.-smoothstep(.25,1.25,length(dv)));",
    " float a1=clamp(lw*.5+.5-abs(fract(f+.5)-.5)/w,0.,1.)*(1.-smoothstep(.2,.5,w));",
    " float a5=clamp(lw*.75+.5-abs(fract(f*.2+.5)-.5)*5./w,0.,1.)*(1.-smoothstep(1.,2.5,w));",
    " vec2 sl=g*uU/uK.x;vec3 c=mix(uPa*(1.+uK.w*clamp((sl.x-sl.y)*.05,-.16,.1)),uAc,k*.04);",
    " if(uS.w>0.){vec2 m=abs(fract((c0-.5*uR)/(uS.w*uPx)+.5)-.5)*uS.w,l=clamp(1.-m*uPx,0.,1.);",
    "  c=mix(c,uIn,(max(l.x,l.y)*.045+max(l.x*step(m.y,5.),l.y*step(m.x,5.))*.28)*(1.-vl));}",
    " c=mix(c,mix(uIn,uAc,k),a1*(.26*uS.y+k*.4)*(1.-vl));",
    " c=mix(c,uAc,a5*(.6*uS.y+k*.35)*(1.-vl*.8));",
    " c=mix(c,uAc,min(pr.y,1.)*.85*(1.-vl*.5));",
    " c*=1.-.07*smoothstep(.55,1.4,length((uv-.5)*2.));",
    " gl_FragColor=vec4(c+hs(c0).x*.01,1);}"
  ].join("\n");

  function rgb(h) {
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  function mq(q) {
    return !!window.matchMedia && matchMedia(q).matches;
  }

  var still = mq("(prefers-reduced-motion: reduce)");
  var coarse = mq("(pointer: coarse)");
  var count = 0;

  document.querySelectorAll(".upw-bg-topo").forEach(function (root) {
    if (root.dataset.upwOn) return;
    root.dataset.upwOn = "1";

    var cv = root.querySelector("canvas");
    var tag = root.querySelector(".upw-bg-topo__tag");
    var gl = cv && cv.getContext("webgl", { alpha: false, antialias: false, depth: false });

    function applyCssColors(t) {
      root.style.setProperty("--upw-paper", t.paper);
      root.style.setProperty("--upw-ink", t.ink);
      root.style.setProperty("--upw-accent", t.accent);
    }

    var currentThemeName = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyCssColors(THEMES[currentThemeName]);

    function off() {
      dead = true;
      cancelAnimationFrame(raf);
      if (cv) cv.remove();
      if (tag) tag.remove();
    }
    if (!gl) {
      topoThemeCallbacks.push(function (name) {
        applyCssColors(THEMES[name] || THEMES.dark);
      });
      return off();
    }

    function sh(type, src) {
      var o = gl.createShader(type);
      gl.shaderSource(o, src);
      gl.compileShader(o);
      return gl.getShaderParameter(o, gl.COMPILE_STATUS) && o;
    }

    function build(dv) {
      var p = gl.createProgram();
      var v = sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}");
      var f = sh(
        gl.FRAGMENT_SHADER,
        (dv ? "#extension GL_OES_standard_derivatives : enable\n#define DV\n" : "") + FRAG
      );
      if (!v || !f) return null;
      gl.attachShader(p, v);
      gl.attachShader(p, f);
      gl.bindAttribLocation(p, 0, "a");
      gl.linkProgram(p);
      return gl.getProgramParameter(p, gl.LINK_STATUS) && p;
    }

    var prog = (gl.getExtension("OES_standard_derivatives") && build(1)) || build(0);
    var U = {};
    if (!prog) return off();

    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    "uR uT uU uPx uPa uIn uAc uH uK uS uP".split(" ").forEach(function (n) {
      U[n] = gl.getUniformLocation(prog, n);
    });

    function applyThemeUniforms(name) {
      var t = THEMES[name] || THEMES.dark;
      applyCssColors(t);
      gl.uniform3fv(U.uPa, rgb(t.paper));
      gl.uniform3fv(U.uIn, rgb(t.ink));
      gl.uniform3fv(U.uAc, rgb(t.accent));
      gl.uniform4f(U.uK, CONFIG.lines, CONFIG.scale, t.veil, CONFIG.relief);
      gl.uniform4f(U.uS, CONFIG.lineWidth, t.opacity, 0, CONFIG.grid);
    }

    applyThemeUniforms(currentThemeName);
    if (!CONFIG.label && tag) {
      tag.remove();
      tag = null;
    }
    cv.addEventListener("webglcontextlost", off);

    var seed = 17 + 31 * count++;
    var W, H, S, unit;
    var A = [0, 0];
    var clock = 0, last = 0, raf = 0, run = false, seen = true, dead = false;
    var fol = 0, grow = still ? 1 : 0, x, y, mx, my, realAt = -1e9, next = 0.6, pi = 0, txtAt = -1, flip = false;
    var P = new Float32Array(16);
    var born = [-9, -9, -9, -9];

    function auto(t) {
      var a = -0.7 + t * 0.3 + 0.5 * Math.sin(t * 0.17);
      var r = 0.34 + 0.05 * Math.sin(t * 0.43 + 1);
      A[0] = W * (0.5 + r * Math.cos(a));
      A[1] = H * (0.5 + r * 0.92 * Math.sin(a));
    }
    function qx(v) { return (v - W / 2) * S / unit; }
    function qy(v) { return (H / 2 - v) * S / unit; }

    function resize() {
      if (dead) return;
      var d = window.devicePixelRatio || 1;
      W = root.clientWidth || 1;
      H = root.clientHeight || 1;
      S = Math.max(Math.min(d, 1), Math.min(d, 2) * CONFIG.quality * (coarse ? 0.8 : 1));
      cv.width = Math.round(W * S) || 1;
      cv.height = Math.round(H * S) || 1;
      unit = Math.max(480, Math.sqrt(W * H)) * S;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(U.uR, cv.width, cv.height);
      gl.uniform1f(U.uU, unit);
      gl.uniform1f(U.uPx, S);
      if (still) {
        x = W * 0.76;
        y = H * 0.27;
      }
      draw();
      cv.style.opacity = 1;
    }

    function draw() {
      var e = grow * grow * (3 - 2 * grow);
      for (var i = 0; i < 4; i++) {
        var age = clock - born[i];
        var f = age < 3 ? 1 - age / 3 : 0;
        P[i * 4 + 2] = age * 0.5;
        P[i * 4 + 3] = CONFIG.pulse * f * Math.min(1, age * 6);
      }
      gl.uniform1f(U.uT, clock * CONFIG.speed + seed);
      gl.uniform4f(U.uH, qx(x), qy(y), CONFIG.hill * 0.75 * e, CONFIG.hillSize * 0.15);
      gl.uniform4fv(U.uP, P);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (!tag) return;
      var fl = x > W - 90;
      var gx = Math.abs(x + (fl ? -42 : 42) - W / 2) - 42 - Math.min(W * 0.46, 280);
      var gy = Math.abs(y - H / 2) - 118;
      var op = e * 0.85 * Math.min(1, Math.max(0, gx, gy) / 40);
      tag.style.opacity = op;
      if (!op) return;
      if (fl !== flip) {
        flip = fl;
        tag.classList.toggle("upw-bg-topo__tag--l", fl);
      }
      tag.style.transform =
        "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)" + (fl ? " translateX(-100%)" : "");
      if (clock - txtAt > 0.12) {
        txtAt = clock;
        tag.textContent =
          Math.round(900 + 420 * e + 150 * Math.sin((x / W) * 5 + 1) + 90 * Math.cos((y / H) * 4)).toLocaleString("pt-BR") + " m";
      }
    }

    function pulse(px, py) {
      var i = pi++ % 4;
      P[i * 4] = qx(px);
      P[i * 4 + 1] = qy(py);
      born[i] = clock;
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min(0.1, Math.max(0, now - last) / 1000);
      var idle = performance.now() - realAt > 2500;
      var k = 1 - Math.exp(-dt * 5);
      last = now;
      clock += dt;
      auto(clock);
      fol += ((idle ? 0 : 1) - fol) * (1 - Math.exp(-dt * 4));
      x += (A[0] + (mx - A[0]) * fol - x) * k;
      y += (A[1] + (my - A[1]) * fol - y) * k;
      grow = Math.min(1, grow + dt * 0.8);
      if (idle && clock > next) {
        pulse(x, y);
        next = clock + 3 + Math.random() * 2;
      }
      draw();
    }

    function check() {
      var on = seen && !document.hidden && !dead;
      if (on && !run) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
      if (!on) cancelAnimationFrame(raf);
      run = on;
    }

    function hit(e) {
      var r = root.getBoundingClientRect();
      var px = e.clientX - r.left;
      var py = e.clientY - r.top;
      if (px < 0 || py < 0 || px > r.width || py > r.height) return false;
      mx = px;
      my = py;
      realAt = performance.now();
      return true;
    }

    topoThemeCallbacks.push(function (name) {
      if (dead) return;
      applyThemeUniforms(name);
      draw();
    });

    W = root.clientWidth || 1;
    H = root.clientHeight || 1;
    auto(0);
    x = mx = A[0];
    y = my = A[1];
    resize();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(root);
    if (still) return;
    window.addEventListener("pointermove", hit, { passive: true });
    window.addEventListener("pointerdown", function (e) {
      if (hit(e)) {
        pulse(mx, my);
        next = clock + 4;
      }
    }, { passive: true });
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (es) {
        seen = es[es.length - 1].isIntersecting;
        check();
      }).observe(root);
    }
    document.addEventListener("visibilitychange", check);
    check();
  });
})();

// Inicialização
availableCountEl.textContent = `${SITES_FOR_SALE.length} projetos disponíveis`;
catalogCountBadgeEl.textContent = `${SITES_FOR_SALE.length} sites disponíveis`;
renderTabs();
renderShowcase();
renderCatalogFilters();
renderCatalogGrid();
