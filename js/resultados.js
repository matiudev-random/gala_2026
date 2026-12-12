// ═══════════════════  GALA 2026 · CEREMONIA DE RESULTADOS  ═══════════════════
// Solo para el anfitrión (GALA_CONFIG.ADMIN). Ideal para proyectar en la gala.
(function () {
  const { mostrar, letras, confeti, esperar, escapar, iniciales } = window.Efectos;
  const API = window.GalaAPI;
  const Sesion = window.GalaSesion;
  const CATS = window.GALA_CATEGORIAS;
  const VOTANTES = window.GALA_VOTANTES;
  const ADMIN = window.GALA_CONFIG.ADMIN;

  let votos = [];
  Efectos.polvo(document.getElementById("polvo"));

  // ── Acceso ─────────────────────────────────────────────────
  async function pantallaLogin(msg = "") {
    const p = await mostrar(`
      <div class="login">
        <span class="laurel">🔐</span>
        <p class="kicker">Solo el anfitrión</p>
        <h1 class="titulo dorado" style="margin-top:10px">${letras("Sala de ceremonia", 0.2, 0.04)}</h1>
        <form class="tarjeta aparece" style="animation-delay:.8s" id="f">
          <div class="campo"><input id="email" type="email" placeholder=" " required /><label for="email">Correo</label></div>
          <div class="campo"><input id="pass" type="password" placeholder=" " required /><label for="pass">Contraseña</label></div>
          <button class="btn" type="submit">Entrar</button>
          <p class="error">${escapar(msg)}</p>
        </form>
      </div>`);
    p.querySelector("#f").onsubmit = (e) => {
      e.preventDefault();
      const v = Sesion.validar(e.target.email.value, e.target.pass.value);
      if (!v || v.id !== ADMIN) return pantallaLogin("Solo el anfitrión puede ver los resultados.");
      Sesion.guardar(v);
      cargar();
    };
  }

  async function cargar() {
    await mostrar(`<div class="cargando"></div><p class="kicker">Abriendo la urna…</p>`);
    try {
      [votos] = await Promise.all([API.todosLosVotos(), esperar(900)]);
    } catch (e) {
      const p = await mostrar(`
        <div class="icono-cat">📡</div><h2 class="titulo">Sin señal del estadio</h2>
        <p class="aviso-servidor">${escapar(e.message)}</p>
        <div class="acciones" style="margin-top:30px"><button class="btn" id="r">Reintentar</button></div>`);
      p.querySelector("#r").onclick = cargar;
      return;
    }
    pantallaParticipacion();
  }

  // ── Quién votó ─────────────────────────────────────────────
  async function pantallaParticipacion() {
    const votaron = new Set(votos.filter((v) => v.categoria === CATS[CATS.length - 1].id).map((v) => v.votante));
    const chips = VOTANTES.map((v, i) => `
      <div class="chip ${votaron.has(v.id) ? "si" : ""}" style="--i:${i}">${votaron.has(v.id) ? "✓" : "…"} ${escapar(v.nombre)}</div>`).join("");
    const p = await mostrar(`
      <p class="kicker aparece">Participación</p>
      <h1 class="titulo-gala dorado" style="margin-top:10px">${letras(`${votaron.size} / ${VOTANTES.length}`, 0.2, 0.08)}</h1>
      <p class="subtitulo aparece" style="animation-delay:.6s">invitados ya votaron</p>
      <div class="chips">${chips}</div>
      <div class="acciones aparece" style="animation-delay:1.4s">
        <button class="btn-fantasma" id="act">↻ Actualizar</button>
        <button class="btn" id="go" ${votos.length ? "" : "disabled"}>Comenzar la ceremonia ✦</button>
      </div>`);
    p.querySelector("#act").onclick = cargar;
    p.querySelector("#go").onclick = () => nominados(0);
  }

  function conteo(cat) {
    const c = Object.fromEntries(cat.candidatos.map((n) => [n, 0]));
    votos.filter((v) => v.categoria === cat.id).forEach((v) => (c[v.candidato] = (c[v.candidato] || 0) + 1));
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }

  // ── Nominados → sobre → ganador ────────────────────────────
  async function nominados(i) {
    if (i >= CATS.length) return pantallaFinal();
    const cat = CATS[i];
    const cab = cat.final
      ? `<div class="trofeo-wrap" style="width:170px;height:170px"><div class="rayos"></div><div class="balon" style="width:100px;height:100px"></div></div>`
      : `<div class="icono-cat">${cat.icono}</div>`;
    const tarjetas = cat.candidatos.map((n, j) => `
      <div class="candidato" style="--i:${j}" data-nombre="${escapar(n)}">
        <div class="avatar">${escapar(iniciales(n))}</div><div class="nombre">${escapar(n)}</div>
      </div>`).join("");
    const p = await mostrar(`
      ${cab}
      <p class="kicker aparece" style="animation-delay:.15s">${cat.final ? "La gran final" : `Premio ${i + 1} de ${CATS.length}`}</p>
      <h1 class="titulo ${cat.final ? "dorado" : ""}" style="margin-top:8px">${letras(cat.titulo, 0.2, 0.04)}</h1>
      <p class="subtitulo aparece" style="animation-delay:.5s">Los nominados son…</p>
      <div class="candidatos">${tarjetas}</div>
      <div class="acciones aparece" style="animation-delay:${0.8 + cat.candidatos.length * 0.09}s">
        <button class="btn" id="sobre">✉️ Abrir el sobre</button>
      </div>`, cat.final ? "final" : "");
    const cartas = [...p.querySelectorAll(".candidato")];
    cartas.forEach((el) => el.addEventListener("animationend", (e) => { if (e.animationName === "carta") el.classList.add("listo"); }));
    if (cat.final) setTimeout(() => confeti({ cantidad: 80, desde: "lados" }), 600);
    p.querySelector("#sobre").onclick = async (e) => {
      e.target.disabled = true;
      e.target.textContent = "Y el ganador es…";
      // Redoble: un foco recorre los nominados cada vez más lento
      let t = 70, k = 0;
      const vueltas = cat.final ? 30 : 20;
      for (let n = 0; n < vueltas; n++) {
        cartas.forEach((c) => c.classList.remove("elegido"));
        cartas[k++ % cartas.length].classList.add("elegido");
        await esperar(t);
        t *= 1.09;
      }
      cartas.forEach((c) => c.classList.remove("elegido"));
      await esperar(500);
      ganador(i);
    };
  }

  async function ganador(i) {
    const cat = CATS[i];
    const filas = conteo(cat);
    const total = filas.reduce((s, f) => s + f[1], 0);
    const max = filas[0]?.[1] || 0;
    const ganadores = max ? filas.filter((f) => f[1] === max).map((f) => f[0]) : [];
    const nombre = ganadores.length ? ganadores.join(" y ") : "Sin votos";
    const barras = filas.map(([n, c], j) => `
      <div class="barra-voto ${c === max && max ? "top" : ""}" style="--i:${j}">
        <span class="n">${escapar(n)}</span>
        <span class="pista"><span class="relleno" style="--p:${total ? (c / total) * 100 : 0}%"></span></span>
        <span class="c">${c}</span>
      </div>`).join("");
    const p = await mostrar(`
      <div class="trofeo-wrap"><div class="rayos"></div>
        <div class="avatar ganador-avatar">${escapar(ganadores.length === 1 ? iniciales(ganadores[0]) : "🏆")}</div></div>
      <p class="kicker aparece" style="animation-delay:.4s">${escapar(cat.titulo)} ${ganadores.length > 1 ? "· ¡Empate!" : ""}</p>
      <h1 class="titulo-gala dorado" style="margin-top:12px">${letras(nombre, 0.7, 0.06)}</h1>
      <div class="barras">${barras}</div>
      <div class="acciones aparece" style="animation-delay:${1.6 + filas.length * 0.1}s">
        <button class="btn" id="sig">${i === CATS.length - 1 ? "Cerrar la gala" : "Siguiente premio"} →</button>
      </div>`, cat.final ? "final" : "");
    confeti({ cantidad: cat.final ? 300 : 160 });
    setTimeout(() => confeti({ cantidad: cat.final ? 200 : 80, desde: "lados" }), 700);
    if (cat.final) setTimeout(() => confeti({ cantidad: 250 }), 1800);
    p.querySelector("#sig").onclick = () => nominados(i + 1);
  }

  async function pantallaFinal() {
    const filas = CATS.map((c, j) => {
      const f = conteo(c), max = f[0]?.[1] || 0;
      const g = max ? f.filter((x) => x[1] === max).map((x) => x[0]).join(" y ") : "—";
      return `<div class="fila-resumen ${c.final ? "final" : ""}" style="--i:${j}">
        <span class="ico">${c.icono}</span>
        <div><div class="cat">${escapar(c.titulo)}</div><div class="voto">${escapar(g)}</div></div></div>`;
    }).join("");
    await mostrar(`
      <p class="kicker aparece">Palmarés</p>
      <h1 class="titulo-gala dorado" style="margin-top:10px">${letras("Gala 2026", 0.2, 0.07)}</h1>
      <div class="resumen">${filas}</div>
      <p class="subtitulo aparece" style="animation-delay:1.4s">Gracias por venir. 🥂</p>`);
    confeti({ cantidad: 200, desde: "lados" });
  }

  const s = Sesion.actual();
  s && s.id === ADMIN ? cargar() : pantallaLogin();
})();
