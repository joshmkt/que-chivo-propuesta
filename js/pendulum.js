/**
 * Motor físico del péndulo interactivo (estilo Swayline / Plumbline / Tessuto)
 * - Oscilación amortiguada con impulso suave continuo (calma editorial)
 * - Interacción real con el cursor y arrastre directo sobre la etiqueta (hangtag)
 * - Corte angular en tiempo real (clip-path polygon) exacto sobre la línea del cordón
 * - Sombra proyectada difusa sobre la pared + inclinación 3D sutil por velocidad
 * - Parallax vertical sutil en fotografías editoriales al hacer scroll
 */

export function initPendulumHero() {
  const hero = document.getElementById("ch-0");
  const rightLayer = document.getElementById("hero-split-right");
  const cordLine = document.getElementById("pendulum-cord");
  const cordShadow = document.getElementById("pendulum-cord-shadow");
  const bob = document.getElementById("pendulum-bob");
  const bobShadow = document.getElementById("pendulum-bob-shadow");
  const bobSheen = document.getElementById("pendulum-sheen");

  if (!hero || !rightLayer || !cordLine || !bob) {
    return { togglePause: () => false, isPaused: () => true, setPreset: () => {} };
  }

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Parámetros físicos
  let angle = 0.08;          // rad (0 = vertical hacia abajo)
  let velocity = 0.0;        // rad/s
  let paused = prefersReduced;
  let dragging = false;
  let hoverTarget = 0;       // ligero empuje del cursor
  let lastPointerX = 0;
  let dragStartAngle = 0;
  let lastTime = performance.now();
  let drivePhase = 0;
  let rafId = 0;
  let heroRect = hero.getBoundingClientRect();

  function measure() {
    heroRect = hero.getBoundingClientRect();
  }

  function computeGeometry(a) {
    const W = Math.max(1, heroRect.width);
    const H = Math.max(1, heroRect.height);
    const isMobile = W < 700;

    // Anclaje ligeramente encima del borde superior para un ángulo elegante
    const anchorX = W * 0.5;
    const anchorY = -H * 0.06;
    const cordLen = isMobile ? H * 0.68 : H * 0.62;

    const bobX = anchorX + Math.sin(a) * cordLen;
    const bobY = anchorY + Math.cos(a) * cordLen;

    // Intersección exacta del rayo (anchor -> bob) con el borde superior (y=0) e inferior (y=H)
    const tanA = Math.tan(a);
    const topX = anchorX + (0 - anchorY) * tanA;
    const botX = anchorX + (H - anchorY) * tanA;

    return { W, H, anchorX, anchorY, bobX, bobY, topX, botX, cordLen };
  }

  function render(a, v) {
    const g = computeGeometry(a);

    // Clip-path limpio del plano derecho (Warm Raw Cotton) siguiendo el hilo
    const topPct = ((g.topX / g.W) * 100).toFixed(3);
    const botPct = ((g.botX / g.W) * 100).toFixed(3);
    rightLayer.style.clipPath = `polygon(${topPct}% 0%, 100% 0%, 100% 100%, ${botPct}% 100%)`;

    // Hilo tenso real en SVG
    cordLine.setAttribute("x1", g.anchorX.toFixed(2));
    cordLine.setAttribute("y1", g.anchorY.toFixed(2));
    cordLine.setAttribute("x2", g.bobX.toFixed(2));
    cordLine.setAttribute("y2", g.bobY.toFixed(2));

    // Sombra suave del hilo proyectada sobre la pared (offset abajo-derecha)
    const sOffX = 24 + Math.sin(a) * 14;
    const sOffY = 26;
    if (cordShadow) {
      cordShadow.setAttribute("x1", (g.anchorX + sOffX * 0.55).toFixed(2));
      cordShadow.setAttribute("y1", g.anchorY.toFixed(2));
      cordShadow.setAttribute("x2", (g.bobX + sOffX).toFixed(2));
      cordShadow.setAttribute("y2", (g.bobY + sOffY).toFixed(2));
    }

    // Hangtag físico colgante con leve rotación 3D según velocidad
    const tiltDeg = (-a * 180) / Math.PI;
    const yawDeg = Math.max(-22, Math.min(22, v * 34));
    bob.style.transform = `translate3d(${g.bobX.toFixed(1)}px, ${g.bobY.toFixed(1)}px, 0) translate(-50%, -14px) rotateZ(${tiltDeg.toFixed(2)}deg) perspective(700px) rotateY(${yawDeg.toFixed(2)}deg)`;

    // Brillo sutil del papel / barniz al girar
    if (bobSheen) {
      const sheenShift = 50 + Math.max(-35, Math.min(35, v * 48 + Math.sin(a) * 28));
      bobSheen.style.background = `linear-gradient(${(110 + tiltDeg).toFixed(1)}deg, transparent ${(sheenShift - 26).toFixed(1)}%, rgba(255,255,255,0.28) ${sheenShift.toFixed(1)}%, transparent ${(sheenShift + 26).toFixed(1)}%)`;
    }

    // Sombra difusa real del hangtag sobre el fondo
    if (bobShadow) {
      bobShadow.style.transform = `translate3d(${(g.bobX + sOffX * 1.15).toFixed(1)}px, ${(g.bobY + sOffY * 1.1).toFixed(1)}px, 0) translate(-50%, -14px) rotateZ(${(tiltDeg * 0.96).toFixed(2)}deg)`;
    }
  }

  function step(now) {
    const dt = Math.min(0.035, Math.max(0.001, (now - lastTime) * 0.001));
    lastTime = now;

    if (!dragging && !paused) {
      // Impulso armónico muy sutil (como péndulo de galería)
      drivePhase += dt * 1.08;
      const naturalRest = Math.sin(drivePhase) * 0.14 + hoverTarget * 0.095;
      const k = 3.2;         // rigidez gravitatoria calmada
      const damping = 0.85;  // amortiguación suave

      const accel = -k * (angle - naturalRest) - damping * velocity;
      velocity += accel * dt;
      angle += velocity * dt;

      // Mantener siempre dentro de un barrido legible y elegante
      angle = Math.max(-0.56, Math.min(0.56, angle));
    }

    render(angle, velocity);
    rafId = requestAnimationFrame(step);
  }

  // Interacción con mouse sobre el hero (solo empuje suave)
  function onHeroPointerMove(e) {
    if (dragging) {
      const dx = e.clientX - lastPointerX;
      const W = Math.max(320, heroRect.width);
      const nextAngle = Math.max(-0.62, Math.min(0.62, dragStartAngle - (dx / (W * 0.58))));
      velocity = (nextAngle - angle) * 6.5;
      angle = nextAngle;
      return;
    }
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    hoverTarget = nx;
  }

  function onBobPointerDown(e) {
    dragging = true;
    lastPointerX = e.clientX;
    dragStartAngle = angle;
    bob.classList.add("is-dragging");
    bob.setPointerCapture?.(e.pointerId);
    e.preventDefault();
  }

  function onPointerUp(e) {
    if (!dragging) return;
    dragging = false;
    bob.classList.remove("is-dragging");
    try { bob.releasePointerCapture?.(e.pointerId); } catch {}
  }

  // Arranque: reposo editorial si reduced-motion, o barrido vivo
  if (prefersReduced) {
    angle = -0.14;
    velocity = 0;
  }
  measure();
  render(angle, velocity);
  window.addEventListener("resize", measure, { passive: true });
  hero.addEventListener("pointermove", onHeroPointerMove, { passive: true });
  bob.addEventListener("pointerdown", onBobPointerDown);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  rafId = requestAnimationFrame(step);

  return {
    togglePause() {
      paused = !paused;
      return paused;
    },
    isPaused() {
      return paused;
    },
    setPreset(targetAngle) {
      velocity = 0;
      angle = Math.max(-0.72, Math.min(0.72, targetAngle));
      paused = true;
      render(angle, 0);
    },
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
    },
  };
}

/**
 * Parallax de scroll sutil sobre fotografías editoriales (solo transform)
 */
export function initEditorialParallax() {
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
