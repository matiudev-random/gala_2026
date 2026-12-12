// Efectos visuales: polvo dorado de fondo, confeti y texto letra a letra.
(function () {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Polvo dorado ───────────────────────────────────────────
  function polvo(canvas) {
    const ctx = canvas.getContext("2d");
    let w, h, ps;
    const n = reducido ? 0 : 90;
    function tam() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.width = innerWidth * dpr;
      h = canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: (Math.random() * 1.6 + 0.4) * dpr,
        vy: -(Math.random() * 0.35 + 0.08) * dpr,
        vx: (Math.random() - 0.5) * 0.15 * dpr,
        a: Math.random() * Math.PI * 2,
      }));
    }
    function paso() {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.y += p.vy; p.x += p.vx; p.a += 0.02;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        const brillo = 0.35 + Math.sin(p.a) * 0.3;
        ctx.beginPath();
        ctx.fillStyle = `rgba(240, 200, 110, ${brillo})`;
        ctx.shadowColor = "rgba(255, 210, 120, .9)";
        ctx.shadowBlur = 8;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(paso);
    }
    addEventListener("resize", tam);
    tam();
    paso();
  }

  // ── Confeti ────────────────────────────────────────────────
  let confCanvas, confCtx, piezas = [], corriendo = false;
  function confeti({ cantidad = 160, desde = "arriba" } = {}) {
    if (reducido) return;
    if (!confCanvas) {
      confCanvas = document.createElement("canvas");
      confCanvas.className = "confeti";
      document.body.appendChild(confCanvas);
      confCtx = confCanvas.getContext("2d");
    }
    confCanvas.width = innerWidth;
    confCanvas.height = innerHeight;
    const colores = ["#f5d27a", "#d4a437", "#fff4d6", "#b8862b", "#ffffff", "#e8c15a"];
    for (let i = 0; i < cantidad; i++) {
      const lado = desde === "lados" ? (i % 2 ? 0 : innerWidth) : Math.random() * innerWidth;
      piezas.push({
        x: lado,
        y: desde === "lados" ? innerHeight * 0.7 : -20 - Math.random() * innerHeight * 0.4,
        vx: desde === "lados" ? (lado === 0 ? 1 : -1) * (Math.random() * 9 + 4) : (Math.random() - 0.5) * 3,
        vy: desde === "lados" ? -(Math.random() * 14 + 6) : Math.random() * 3 + 2,
        w: Math.random() * 8 + 5, h: Math.random() * 5 + 3,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        color: colores[(Math.random() * colores.length) | 0],
        vida: 0,
      });
    }
    if (!corriendo) { corriendo = true; requestAnimationFrame(animarConfeti); }
  }
  function animarConfeti() {
    confCtx.clearRect(0, 0, confCanvas.width, confCanvas.height);
    piezas = piezas.filter((p) => p.y < innerHeight + 40 && p.vida < 600);
    for (const p of piezas) {
      p.vy += 0.18; p.vx *= 0.99; p.vy = Math.min(p.vy, 6);
      p.x += p.vx + Math.sin(p.vida / 10) * 0.6; p.y += p.vy;
      p.rot += p.vr; p.vida++;
      confCtx.save();
      confCtx.translate(p.x, p.y);
      confCtx.rotate(p.rot);
      confCtx.scale(1, Math.cos(p.vida / 6));
      confCtx.fillStyle = p.color;
      confCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confCtx.restore();
    }
    if (piezas.length) requestAnimationFrame(animarConfeti);
    else { corriendo = false; confCtx.clearRect(0, 0, confCanvas.width, confCanvas.height); }
  }

  // ── Texto letra a letra ────────────────────────────────────
  function letras(texto, retrasoBase = 0, paso = 0.045) {
    let i = 0;
    return texto.split(" ").map((palabra) => {
      const html = [...palabra].map((c) =>
        `<span class="letra" style="animation-delay:${(retrasoBase + i++ * paso).toFixed(3)}s">${c}</span>`
      ).join("");
      i++;
      return `<span class="palabra">${html}</span>`;
    }).join(" ");
  }

  const esperar = (ms) => new Promise((r) => setTimeout(r, reducido ? Math.min(ms, 150) : ms));

  // ── Cambio de pantalla con transición de salida/entrada ────
  let cambiando = Promise.resolve();
  function mostrar(html, clase = "") {
    cambiando = cambiando.then(async () => {
      const escena = document.getElementById("escena");
      const vieja = escena.querySelector(".pantalla");
      if (vieja) {
        vieja.classList.remove("entrar");
        vieja.classList.add("salir");
        await esperar(500);
      }
      escena.innerHTML = `<section class="pantalla entrar ${clase}">${html}</section>`;
      scrollTo({ top: 0 });
      const nueva = escena.firstElementChild;
      nueva.addEventListener("animationend", (e) => {
        if (e.target === nueva) nueva.classList.remove("entrar");
      });
      return nueva;
    });
    return cambiando;
  }

  const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const iniciales = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

  window.Efectos = { polvo, confeti, letras, esperar, reducido, mostrar, escapar, iniciales };
})();
