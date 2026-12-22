/**
 * Controlador principal — Que Chivo (Edición Editorial)
 * Renderiza el contenido completo en layouts editoriales abiertos sin cajas IA,
 * sincroniza la píldora activa superior con el scroll, controla parallax sutil,
 * los toggles de tabla, el Armador en vivo y los atajos de presentación.
 */

import {
  CHAPTERS,
  CHALLENGES,
  METHODOLOGY_STAGES,
  SPLIT_QUOTE_RATIONALE,
  BRANDING_TIERS,
  BRANDING_TABLE_ROWS,
  BRANDING_TERMS,
  PLATFORMS,
  CONTENT_PILLARS,
  CONTENT_FORMATS,
  KPI_SIGNALS,
  SOCIAL_TIERS,
  SOCIAL_TABLE_ROWS,
  SOCIAL_TERMS,
  AUTHORITY_PILLARS,
  NEXT_STEPS,
  calculateProposalRoute,
  formatSummaryText,
} from "./proposal-data.js";

const NAV_DOT_COLORS = [
  "#d94e28", "#b9a77e", "#8fa0a8", "#a8574b",
  "#7b9e89", "#c8a96e", "#d94e28", "#9b978e",
];

const NAV_SHORT_LABELS = [
  "Portada", "Diagnóstico", "Método", "Branding",
  "Estrategia", "Social", "Armador", "Cierre",
];

const state = {
  activeChapter: 0,
  brandId: "b2",
  socialId: "s2",
  commit3Months: true,
  popoverOpen: false,
};

let lastCalc = null;
let toastTimer = null;

function initEditorialParallax() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const els = Array.from(document.querySelectorAll("[data-parallax]"));
  if (!els.length) return;
  let ticking = false;
  function update() {
    const vh = window.innerHeight || 900;
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) continue;
      const speed = parseFloat(el.getAttribute("data-parallax")) || 0.06;
      const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const shift = Math.max(-28, Math.min(28, progress * speed * 320));
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
    }
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

function renderNavAndPopover() {
  const pillBar = document.getElementById("nav-pill-bar");
  const popList = document.getElementById("popover-chapters");

  pillBar.innerHTML = CHAPTERS.map(
    (ch, i) => `
      <a href="#${ch.id}" class="nav-pill${i === 0 ? " is-active" : ""}" data-jump="${i}" id="nav-pill-${i}">
        <span class="nav-pill-dot" style="--dot-color:${NAV_DOT_COLORS[i]}" aria-hidden="true"></span>
        <span>${NAV_SHORT_LABELS[i]}</span>
      </a>`
  ).join("");

  popList.innerHTML = CHAPTERS.map(
    (ch, i) => `
      <a href="#${ch.id}" class="pop-ch-link${i === 0 ? " is-active" : ""}" data-jump="${i}" id="pop-ch-${i}">
        <strong>${ch.label}</strong>
        <span>${String(i + 1).padStart(2, "0")}</span>
      </a>`
  ).join("");
}

function renderDiagnosisAndMethod() {
  document.getElementById("challenges-rows").innerHTML = CHALLENGES.map(
    (c, idx) => `
      <article class="editorial-row">
        <span class="row-num">${String(idx + 1).padStart(2, "0")}</span>
        <div>
          <h3 class="row-title">${c.title}</h3>
          <p class="row-body">${c.problem}</p>
          <p class="row-solution">${c.solution}</p>
        </div>
      </article>`
  ).join("");

  document.getElementById("method-strip").innerHTML = METHODOLOGY_STAGES.map(
    (m) => `
      <article class="method-col${m.accent ? " is-lead" : ""}">
        <div class="method-col-num">ETAPA ${m.num}</div>
        <h3 class="method-col-verb">${m.verb}</h3>
        <div class="method-col-phase">${m.phase}</div>
        <p>${m.desc}</p>
      </article>`
  ).join("");

  document.getElementById("split-note").innerHTML = SPLIT_QUOTE_RATIONALE.map(
    (r, idx) => `
      <article class="split-note-item${idx === 0 ? " is-accent" : ""}">
        <div class="split-note-k">${r.tag}</div>
        <h3 class="split-note-title">${r.type}</h3>
        <p>${r.detail}</p>
      </article>`
  ).join("");
}

function buildComparisonTable(headers, rows, recIdx) {
  return `
    <table class="compare-table">
      <thead>
        <tr>
          ${headers.map((h, i) => `<th class="${i === recIdx ? "is-rec" : ""}">${h}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
            <tr class="${r.strong ? "is-strong" : ""}">
              <td class="row-label">${r.label}</td>
              ${r.values.map((v, i) => `<td class="${i + 1 === recIdx ? "is-rec" : ""}">${v}</td>`).join("")}
            </tr>`
          )
          .join("")}
      </tbody>
    </table>`;
}

function renderBranding() {
  document.getElementById("branding-columns").innerHTML = BRANDING_TIERS.map(
    (t) => `
      <article class="rate-col${t.recommended ? " is-rec" : ""}">
        <div class="rate-meta-row">
          <span class="rate-num">${t.num}</span>
          ${t.recommended ? '<span class="rate-rec-tag">Recomendado</span>' : ""}
        </div>
        <h3 class="rate-name">${t.name}</h3>
        <div class="rate-price-line">
          <span class="rate-price">$${t.price}</span>
          <span class="rate-cadence">USD · ${t.recommended ? "pago único" : t.cadence.toLowerCase()}</span>
        </div>
        <div class="rate-quick">Entrega: ${t.delivery} · ${t.revisions}</div>
        <p class="rate-outcome">${t.outcome}</p>
        <ul class="rate-items">
          ${t.items.map((it) => `<li><strong>${it.title}</strong><span>${it.desc}</span></li>`).join("")}
        </ul>
        <div class="rate-foot">
          <p class="rate-note"><strong>Archivos:</strong> ${t.files}</p>
          <p class="rate-note">${t.scopeNote}</p>
          <button type="button" class="rate-pick-btn" data-select-brand="${t.id}" id="btn-card-brand-${t.id}">Elegir para mi ruta</button>
        </div>
      </article>`
  ).join("");

  document.getElementById("branding-table-wrap").innerHTML = buildComparisonTable(
    ["Concepto", "Nivel 1: Identidad Esencial", "Nivel 2: Branding Streetwear ★", "Nivel 3: Marca & Empaque"],
    BRANDING_TABLE_ROWS,
    2
  );

  document.getElementById("branding-terms-grid").innerHTML = BRANDING_TERMS.map(
    (t) => `<div class="term-item"><h4>${t.title}</h4><p>${t.body}</p></div>`
  ).join("");
}

function renderStrategyAndSocial() {
  document.getElementById("channels-list").innerHTML = PLATFORMS.map(
    (p) => `
      <article class="channel-row">
        <div class="channel-head">
          <h3 class="channel-name">${p.name.charAt(0) + p.name.slice(1).toLowerCase()}</h3>
          <span class="channel-role">${p.role}</span>
        </div>
        <p class="channel-desc">${p.desc}</p>
        <div class="channel-tier">${p.tierNote}</div>
      </article>`
  ).join("");

  document.getElementById("pillars-open-grid").innerHTML = CONTENT_PILLARS.map(
    (p) => `
      <article class="pillar-open">
        <div class="pillar-open-top">
          <span>Pilar ${p.num}</span>
          <span>${p.tag}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </article>`
  ).join("");

  document.getElementById("formats-clean-list").innerHTML = [
    ...CONTENT_FORMATS.map((f) => `<div><strong>${f.name}</strong><span>${f.desc}</span></div>`),
    `<div><strong>Flujo de cotizaciones</strong><span>Nivel 2 integra auto-DM de bienvenida (talla, cantidad e idea); Nivel 3 suma un banco de respuestas rápidas para DM y WhatsApp.</span></div>`,
  ].join("");

  document.getElementById("kpis-clean-list").innerHTML = KPI_SIGNALS.map(
    (k) => `<div><strong>${k.idx} — ${k.name}</strong><span>${k.desc}</span></div>`
  ).join("");

  document.getElementById("social-columns").innerHTML = SOCIAL_TIERS.map(
    (t) => `
      <article class="rate-col${t.recommended ? " is-rec" : ""}">
        <div class="rate-meta-row">
          <span class="rate-num">${t.num}</span>
          ${t.recommended ? '<span class="rate-rec-tag">Recomendado</span>' : ""}
        </div>
        <h3 class="rate-name">${t.name}</h3>
        <div class="rate-price-line">
          <span class="rate-price">$${t.price}</span>
          <span class="rate-cadence">USD / mes</span>
        </div>
        <div class="rate-quick">${t.platforms}<br />Requiere de ti: ${t.ownerTime}</div>
        <p class="rate-outcome">${t.outcome}</p>
        <ul class="rate-items">
          ${t.items.map((it) => `<li><strong>${it.title}</strong><span>${it.desc}</span></li>`).join("")}
        </ul>
        <div class="rate-foot">
          <p class="rate-note">${t.adsNote}</p>
          <button type="button" class="rate-pick-btn" data-select-social="${t.id}" id="btn-card-social-${t.id}">Elegir para mi ruta</button>
        </div>
      </article>`
  ).join("");

  document.getElementById("social-table-wrap").innerHTML = buildComparisonTable(
    ["Dimensión", "Nivel 1: Presencia Constante", "Nivel 2: Captación de Cotizaciones", "Nivel 3: Crecimiento 360° + Ads"],
    SOCIAL_TABLE_ROWS,
    -1
  );

  document.getElementById("social-terms-grid").innerHTML = SOCIAL_TERMS.map(
    (t) => `<div class="term-item"><h4>${t.title}</h4><p>${t.body}</p></div>`
  ).join("");
}

function renderBuilderRows() {
  const brandOpts = [
    ...BRANDING_TIERS.map((t) => ({ id: t.id, name: t.name, sub: t.recommended ? "Recomendado" : t.delivery, price: `$${t.price} USD` })),
    { id: "none", name: "Sin Branding", sub: "Solo gestión", price: "$0" },
  ];
  const socialOpts = [
    ...SOCIAL_TIERS.map((t) => ({ id: t.id, name: t.name, sub: t.recommended ? "Recomendado" : t.platforms, price: `$${t.price} / mes` })),
    { id: "none", name: "Solo Branding", sub: "Sin mensualidad", price: "$0" },
  ];

  document.getElementById("builder-brand-rows").innerHTML = brandOpts
    .map(
      (o) => `
      <button type="button" class="choice-row" data-brand-opt="${o.id}" id="opt-brand-${o.id}">
        <span class="choice-left">
          <span class="choice-radio" aria-hidden="true"></span>
          <span>
            <span class="choice-name">${o.name}</span>
            <span class="choice-sub">${o.sub}</span>
          </span>
        </span>
        <span class="choice-price">${o.price}</span>
      </button>`
    )
    .join("");

  document.getElementById("builder-social-rows").innerHTML = socialOpts
    .map(
      (o) => `
      <button type="button" class="choice-row" data-social-opt="${o.id}" id="opt-social-${o.id}">
        <span class="choice-left">
          <span class="choice-radio" aria-hidden="true"></span>
          <span>
            <span class="choice-name">${o.name}</span>
            <span class="choice-sub">${o.sub}</span>
          </span>
        </span>
        <span class="choice-price">${o.price}</span>
      </button>`
    )
    .join("");
}

function renderClosing() {
  document.getElementById("authority-list").innerHTML = AUTHORITY_PILLARS.map(
    (p) => `<div><strong>${p.num} — ${p.title}</strong><span>${p.desc}</span></div>`
  ).join("");

  document.getElementById("next-steps-open").innerHTML = NEXT_STEPS.map(
    (s) => `
      <article class="step-open">
        <div class="step-open-num">${s.num}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </article>`
  ).join("");
}

function updateRouteBuilder() {
  const calc = calculateProposalRoute(state.brandId, state.socialId, state.commit3Months);
  lastCalc = calc;

  document.querySelectorAll("[data-brand-opt]").forEach((el) => {
    el.classList.toggle("is-selected", el.getAttribute("data-brand-opt") === state.brandId);
  });
  document.querySelectorAll("[data-social-opt]").forEach((el) => {
    el.classList.toggle("is-selected", el.getAttribute("data-social-opt") === state.socialId);
  });
  document.querySelectorAll("[data-select-brand]").forEach((el) => {
    const active = el.getAttribute("data-select-brand") === state.brandId;
    el.classList.toggle("is-selected", active);
    el.textContent = active ? "✓ Seleccionado en tu ruta" : "Elegir para mi ruta";
  });
  document.querySelectorAll("[data-select-social]").forEach((el) => {
    const active = el.getAttribute("data-select-social") === state.socialId;
    el.classList.toggle("is-selected", active);
    el.textContent = active ? "✓ Seleccionado en tu ruta" : "Elegir para mi ruta";
  });

  document.getElementById("rcpt-today-sub").textContent = calc.brand
    ? "50% anticipo para activar Branding"
    : calc.social
    ? "Mes 1 anticipado (sin Branding)"
    : "Selecciona al menos un nivel";
  document.getElementById("rcpt-today-amount").textContent = `$${calc.todayDeposit} USD`;
  document.getElementById("rcpt-brand-name").textContent = calc.brand ? `${calc.brand.name} ($${calc.brand.price})` : "No incluido";
  document.getElementById("rcpt-delivery-amount").textContent = calc.brand ? `$${calc.onDelivery} USD` : "$0 USD";
  document.getElementById("rcpt-monthly-amount").textContent = calc.social ? `$${calc.month2Recurring} USD / mes` : "$0 USD / mes";
  document.getElementById("rcpt-owner-time").textContent = calc.ownerTime;
  document.getElementById("rcpt-timeline").textContent = calc.timelineLabel;

  const bonusBox = document.getElementById("rcpt-bonus-box");
  bonusBox.classList.toggle("is-unlocked", calc.bonusUnlocked);
  document.getElementById("rcpt-bonus-tag").textContent = calc.bonusUnlocked
    ? "Bono por aprobación conjunta · Desbloqueado"
    : "Bono por aprobación conjunta · Requisito pendiente";
  document.getElementById("rcpt-bonus-text").textContent = calc.bonusStatusText;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 2600);
}

async function copySummary() {
  if (!lastCalc) return;
  const text = formatSummaryText(lastCalc);
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else throw new Error("fallback");
    showToast("Resumen copiado al portapapeles");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Resumen copiado al portapapeles");
    } catch {
      showToast("Copia manual: revisa permisos del navegador");
    }
    document.body.removeChild(ta);
  }
}

function jumpToChapter(idx, keepPopover = false) {
  const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
  const target = document.getElementById(CHAPTERS[clamped].id);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  if (!keepPopover) closePopover();
}

function openPopover() {
  state.popoverOpen = true;
  document.getElementById("presenter-popover").classList.add("is-open");
  document.getElementById("btn-presenter-toggle").setAttribute("aria-expanded", "true");
}

function closePopover() {
  state.popoverOpen = false;
  document.getElementById("presenter-popover").classList.remove("is-open");
  document.getElementById("btn-presenter-toggle").setAttribute("aria-expanded", "false");
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => showToast("Usa F11 para pantalla completa"));
  } else {
    document.exitFullscreen?.();
  }
}

function setupViewToggle(cbId, tbId, cpId, tpId) {
  const cb = document.getElementById(cbId);
  const tb = document.getElementById(tbId);
  const cp = document.getElementById(cpId);
  const tp = document.getElementById(tpId);
  function apply(showTable) {
    cb.classList.toggle("is-active", !showTable);
    tb.classList.toggle("is-active", showTable);
    cb.setAttribute("aria-selected", String(!showTable));
    tb.setAttribute("aria-selected", String(showTable));
    cp.hidden = showTable;
    tp.hidden = !showTable;
  }
  cb.addEventListener("click", () => apply(false));
  tb.addEventListener("click", () => apply(true));
}

function setupTermsDrawer(btnId, bodyId) {
  const btn = document.getElementById(btnId);
  const body = document.getElementById(bodyId);
  const plus = btn.querySelector(".terms-plus");
  btn.addEventListener("click", () => {
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!isOpen));
    body.hidden = isOpen;
    if (plus) plus.textContent = isOpen ? "+" : "−";
  });
}

function setupScrollTracking() {
  const sections = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(Boolean);
  let ticking = false;

  function update() {
    const probe = window.scrollY + window.innerHeight * 0.35;
    let idx = 0;
    for (let i = 0; i < sections.length; i++) {
      const top = sections[i].offsetTop;
      if (probe >= top) idx = i;
    }
    if (idx !== state.activeChapter) {
      state.activeChapter = idx;
      document.querySelectorAll(".nav-pill").forEach((el, i) => el.classList.toggle("is-active", i === idx));
      document.querySelectorAll(".pop-ch-link").forEach((el, i) => el.classList.toggle("is-active", i === idx));
      document.getElementById("pop-chapter-counter").textContent = `${String(idx + 1).padStart(2, "0")} / 08`;
    }
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

function setupReveals() {
  const reveals = document.querySelectorAll(".reveal");
  const rail = document.getElementById("scale-rail");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    rail?.classList.add("is-filled");
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.closest("#ch-1")) rail?.classList.add("is-filled");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
}

function bindEvents() {
  document.getElementById("btn-presenter-toggle").addEventListener("click", (e) => {
    e.stopPropagation();
    state.popoverOpen ? closePopover() : openPopover();
  });

  document.getElementById("btn-pop-prev").addEventListener("click", () => {
    jumpToChapter(state.activeChapter - 1, true);
  });

  document.getElementById("btn-pop-next").addEventListener("click", () => {
    jumpToChapter(state.activeChapter + 1, true);
  });

  document.getElementById("btn-pop-copy").addEventListener("click", () => {
    copySummary();
    closePopover();
  });

  document.getElementById("btn-fullscreen-pop").addEventListener("click", toggleFullscreen);
  document.getElementById("toggle-commit-3m").addEventListener("change", (e) => {
    state.commit3Months = e.target.checked;
    updateRouteBuilder();
  });
  document.getElementById("btn-copy-summary-builder").addEventListener("click", copySummary);
  document.getElementById("btn-copy-summary-final").addEventListener("click", copySummary);

  document.addEventListener("click", (e) => {
    if (state.popoverOpen && !e.target.closest("#presenter-popover") && !e.target.closest("#btn-presenter-toggle")) {
      closePopover();
    }
    const j = e.target.closest("[data-jump]");
    if (j) { e.preventDefault(); jumpToChapter(Number(j.getAttribute("data-jump"))); return; }
    const bo = e.target.closest("[data-brand-opt]");
    if (bo) { state.brandId = bo.getAttribute("data-brand-opt"); updateRouteBuilder(); return; }
    const so = e.target.closest("[data-social-opt]");
    if (so) { state.socialId = so.getAttribute("data-social-opt"); updateRouteBuilder(); return; }
    const cb = e.target.closest("[data-select-brand]");
    if (cb) { state.brandId = cb.getAttribute("data-select-brand"); updateRouteBuilder(); showToast("Branding agregado a tu ruta"); return; }
    const cs = e.target.closest("[data-select-social]");
    if (cs) { state.socialId = cs.getAttribute("data-select-social"); updateRouteBuilder(); showToast("Social Media agregado a tu ruta"); }
  });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (e.key === "Escape" && state.popoverOpen) { closePopover(); return; }
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "f" || e.key === "F") { e.preventDefault(); toggleFullscreen(); return; }
    if (e.key >= "1" && e.key <= "8") { e.preventDefault(); jumpToChapter(Number(e.key) - 1); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); jumpToChapter(state.activeChapter + 1); }
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); jumpToChapter(state.activeChapter - 1); }
  });
}

function init() {
  renderNavAndPopover();
  renderDiagnosisAndMethod();
  renderBranding();
  renderStrategyAndSocial();
  renderBuilderRows();
  renderClosing();

  setupViewToggle("btn-branding-cards", "btn-branding-table", "branding-cards-panel", "branding-table-panel");
  setupViewToggle("btn-social-cards", "btn-social-table", "social-cards-panel", "social-table-panel");
  setupTermsDrawer("btn-branding-terms", "branding-terms-body");
  setupTermsDrawer("btn-social-terms", "social-terms-body");

  initEditorialParallax();
  updateRouteBuilder();
  bindEvents();
  setupScrollTracking();
  setupReveals();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
