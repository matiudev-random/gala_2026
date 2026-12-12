// ═══════════════════════  GALA 2026 · VOTACIÓN  ═══════════════════════
(function () {
  const { mostrar, letras, confeti, esperar, escapar, iniciales } = window.Efectos;
  const API = window.GalaAPI;
  const Sesion = window.GalaSesion;
  const CATS = window.GALA_CATEGORIAS;

  let usuario = null;
  let eleccion = {};      // { categoriaId: candidato }
  let enviados = new Set(); // categorías que ya están guardadas en el servidor

  Efectos.polvo(document.getElementById("polvo"));

  const claveBorrador = () => `gala_borrador_${usuario.id}`;
  const guardarBorrador = () => localStorage.setItem(claveBorrador(), JSON.stringify(eleccion));
  const leerBorrador = () => { try { return JSON.parse(localStorage.getItem(claveBorrador())) || {}; } catch { return {}; } };

  function barraUsuario() {
    const barra = document.getElementById("barra");
    if (!usuario) { barra.innerHTML = ""; return; }
    barra.innerHTML = `<div class="barra-usuario"><span>Votando como</span> <b>${escapar(usuario.nombre)}</b>
      <button class="btn-fantasma" id="salir">Salir</button></div>`;
    barra.querySelector("#salir").onclick = () => {
      Sesion.cerrar(); usuario = null; eleccion = {}; enviados = new Set();
      barraUsuario(); pantallaLogin();
    };
  }

  // ── Login ──────────────────────────────────────────────────
  async function pantallaLogin() {
    const p = await mostrar(`
      <div class="login">
        <span class="laurel">🏆</span>
        <p class="kicker aparece" style="animation-delay:.2s">Ceremonia de premios</p>
        <h1 class="titulo-gala dorado" style="margin-top:12px">${letras("Gala 2026", 0.35, 0.07)}</h1>
        <p class="subtitulo aparece" style="animation-delay:1s">Tu voto decide quién se lleva la gloria</p>
        <form class="tarjeta aparece" style="animation-delay:1.25s" id="form-login" autocomplete="on">
          <div class="campo">
            <input id="email" type="email" placeholder=" " autocomplete="username" required />
            <label for="email">Correo</label>
          </div>
          <div class="campo">
            <input id="pass" type="password" placeholder=" " autocomplete="current-password" required />
            <label for="pass">Contraseña</label>
          </div>
          <button class="btn" type="submit">Entrar a la gala</button>
          <p class="error" id="error-login"></p>
        </form>
      </div>`);
    const form = p.querySelector("#form-login");
    form.onsubmit = (e) => {
      e.preventDefault();
      const v = Sesion.validar(form.email.value, form.pass.value);
      if (!v) {
        p.querySelector("#error-login").textContent = "Ese correo o contraseña no está en la lista de invitados.";
        form.classList.remove("temblor"); void form.offsetWidth; form.classList.add("temblor");
        return;
      }
      Sesion.guardar(v);
      entrar(v);
    };
  }

  // ── Comprobar si ya votó ───────────────────────────────────
  async function entrar(v) {
    usuario = v;
    barraUsuario();
    await mostrar(`<div class="cargando"></div><p class="kicker">Buscando tu invitación…</p>`);
    let votos;
    try {
      [votos] = await Promise.all([API.votosDe(usuario.id), esperar(900)]);
    } catch (e) {
      return pantallaError(e, () => entrar(v));
    }
    enviados = new Set(votos.map((x) => x.categoria));
    if (CATS.every((c) => enviados.has(c.id))) return pantallaYaVoto(votos);

    eleccion = leerBorrador();
    votos.forEach((x) => (eleccion[x.categoria] = x.candidato)); // lo guardado manda
    pantallaBienvenida();
  }

  async function pantallaError(e, reintentar) {
    const msg = e instanceof API.ServidorCaido ? e.message : `Algo salió mal: ${e.message}`;
    const p = await mostrar(`
      <div class="icono-cat">📡</div>
      <h2 class="titulo">Sin señal del estadio</h2>
      <p class="aviso-servidor">${escapar(msg)}</p>
      <div class="acciones" style="margin-top:30px"><button class="btn" id="reintentar">Reintentar</button></div>`);
    p.querySelector("#reintentar").onclick = reintentar;
  }

  // ── Bienvenida ─────────────────────────────────────────────
  async function pantallaBienvenida() {
    const p = await mostrar(`
      <p class="kicker aparece">Bienvenido a la gala</p>
      <h1 class="nombre-grande dorado">${letras(usuario.nombre, 0.3, 0.08)}</h1>
      <p class="texto-intro aparece" style="animation-delay:1.1s">
        Te esperan <b>${CATS.length} premios</b> y los nominados son tus amigos. Elige con el corazón (o con rencor).
        Al final revisas tus elecciones y las envías: <b>solo se puede votar una vez</b>.
      </p>
      <div class="aparece" style="animation-delay:1.5s"><button class="btn" id="empezar">Comenzar ✦</button></div>`);
    p.querySelector("#empezar").onclick = () => {
      const primera = CATS.findIndex((c) => !eleccion[c.id]);
      irA(primera === -1 ? 0 : primera);
    };
  }

  function irA(i) {
    if (i >= CATS.length) return pantallaResumen();
    const cat = CATS[i];
    if (cat.final && !irA.introVista) { irA.introVista = true; return introGranFinal(i); }
    pantallaCategoria(i);
  }

  // ── Intro de la gran final ─────────────────────────────────
  async function introGranFinal(i) {
    const telon = document.createElement("div");
    telon.className = "telon";
    telon.innerHTML = "<i></i><i></i>";
    await mostrar(`
      <p class="kicker aparece" style="animation-delay:2.4s">Y llega el momento más esperado</p>
      <div class="trofeo-wrap aparece" style="animation-delay:2.8s; margin-top:26px"><div class="rayos"></div><div class="balon"></div></div>
      <h1 class="titulo-gala dorado">${letras("Balón de Oro", 3.4, 0.08)}</h1>
      <p class="subtitulo aparece" style="animation-delay:4.4s">La gran final de la noche</p>
      <div class="aparece" style="animation-delay:5s; margin-top:34px"><button class="btn" id="votar-final">Votar al mejor ✦</button></div>`, "final");
    document.body.appendChild(telon);
    setTimeout(() => telon.remove(), 3200);
    setTimeout(() => confeti({ cantidad: 120, desde: "lados" }), 4300);
    document.getElementById("votar-final").onclick = () => pantallaCategoria(i);
  }

  // ── Categoría ──────────────────────────────────────────────
  async function pantallaCategoria(i) {
    const cat = CATS[i];
    const progreso = CATS.map((c, j) =>
      `<i class="${j < i ? "hecho" : j === i ? "actual" : ""} ${c.final ? "final" : ""}" title="${escapar(c.titulo)}"></i>`).join("");
    const cabecera = cat.final
      ? `<div class="trofeo-wrap" style="width:150px;height:150px"><div class="rayos"></div><div class="balon" style="width:86px;height:86px"></div></div>`
      : `<div class="icono-cat">${cat.icono}</div>`;
    const nominados = cat.candidatos.filter((n) => n !== usuario.nombre); // nadie se vota a sí mismo
    const tarjetas = nominados.map((n, j) => `
      <button class="candidato ${eleccion[cat.id] === n ? "elegido" : ""}" style="--i:${j}" data-nombre="${escapar(n)}">
        <span class="check">✓</span>
        <div class="avatar">${escapar(iniciales(n))}</div>
        <div class="nombre">${escapar(n)}</div>
      </button>`).join("");

    const p = await mostrar(`
      <div class="progreso">${progreso}</div>
      ${cabecera}
      <p class="kicker aparece" style="animation-delay:.15s">Categoría ${i + 1} de ${CATS.length}</p>
      <h2 class="titulo ${cat.final ? "dorado" : ""}" style="margin-top:8px">${letras(cat.titulo, 0.2, 0.035)}</h2>
      <p class="subtitulo aparece" style="animation-delay:.45s">${escapar(cat.subtitulo)}</p>
      <div class="candidatos ${eleccion[cat.id] ? "con-eleccion" : ""}">${tarjetas}</div>
      <div class="acciones aparece" style="animation-delay:${0.6 + nominados.length * 0.06}s">
        ${i > 0 ? `<button class="btn-fantasma" id="atras">← Atrás</button>` : ""}
        <button class="btn" id="siguiente" ${eleccion[cat.id] ? "" : "disabled"}>
          ${i === CATS.length - 1 ? "Ver mis votos" : "Siguiente"} →
        </button>
      </div>`, cat.final ? "final" : "");

    const grid = p.querySelector(".candidatos");
    const btnSig = p.querySelector("#siguiente");
    grid.querySelectorAll(".candidato").forEach((el) => {
      el.addEventListener("animationend", (e) => { if (e.target === el && e.animationName === "carta") el.classList.add("listo"); });
      el.onclick = (ev) => {
        grid.querySelectorAll(".candidato").forEach((x) => x.classList.remove("elegido"));
        el.classList.add("elegido");
        grid.classList.add("con-eleccion");
        onda(el, ev);
        eleccion[cat.id] = el.dataset.nombre;
        guardarBorrador();
        btnSig.disabled = false;
        if (cat.final) confeti({ cantidad: 50 });
      };
    });
    btnSig.onclick = () => irA(i + 1);
    const atras = p.querySelector("#atras");
    if (atras) atras.onclick = () => pantallaCategoria(i - 1);
  }

  function onda(el, ev) {
    const r = el.getBoundingClientRect();
    const s = Math.max(r.width, r.height);
    const o = document.createElement("span");
    o.className = "onda";
    o.style.cssText = `width:${s}px;height:${s}px;left:${(ev.clientX || r.left + r.width / 2) - r.left - s / 2}px;top:${(ev.clientY || r.top + r.height / 2) - r.top - s / 2}px`;
    el.appendChild(o);
    setTimeout(() => o.remove(), 700);
  }

  // ── Resumen y envío ────────────────────────────────────────
  async function pantallaResumen() {
    const filas = CATS.map((c, j) => `
      <div class="fila-resumen ${c.final ? "final" : ""}" style="--i:${j}">
        <span class="ico">${c.icono}</span>
        <div><div class="cat">${escapar(c.titulo)}</div><div class="voto">${escapar(eleccion[c.id] || "—")}</div></div>
        ${enviados.has(c.id) ? "" : `<button data-i="${j}">Cambiar</button>`}
      </div>`).join("");
    const p = await mostrar(`
      <p class="kicker aparece">Último paso</p>
      <h2 class="titulo dorado" style="margin-top:8px">${letras("Tus votos", 0.15, 0.05)}</h2>
      <p class="subtitulo aparece" style="animation-delay:.4s">Revisa bien: una vez enviados no hay vuelta atrás</p>
      <div class="resumen">${filas}</div>
      <div class="acciones aparece" style="animation-delay:${0.5 + CATS.length * 0.08}s">
        <button class="btn" id="enviar">Enviar mis votos 🏆</button>
      </div>`);
    p.querySelectorAll(".fila-resumen button").forEach((b) => (b.onclick = () => pantallaCategoria(+b.dataset.i)));
    p.querySelector("#enviar").onclick = enviar;
  }

  async function enviar() {
    const faltan = CATS.filter((c) => !eleccion[c.id]);
    if (faltan.length) return pantallaCategoria(CATS.indexOf(faltan[0]));

    await mostrar(`<div class="cargando"></div><p class="kicker">Depositando tus votos en la urna…</p>`);
    try {
      for (const c of CATS) {
        if (enviados.has(c.id)) continue;
        await API.guardarVoto(usuario.id, c.id, eleccion[c.id]);
        enviados.add(c.id);
      }
      await esperar(700);
    } catch (e) {
      return pantallaError(e, enviar);
    }
    localStorage.removeItem(claveBorrador());
    pantallaGracias();
  }

  async function pantallaGracias() {
    const p = await mostrar(`
      <div class="trofeo-wrap"><div class="rayos"></div><div class="balon"></div></div>
      <p class="kicker aparece" style="animation-delay:.6s">Votos registrados</p>
      <h1 class="titulo-gala dorado" style="margin-top:12px">${letras("¡Gracias, " + usuario.nombre + "!", 0.8, 0.05)}</h1>
      <p class="texto-intro aparece" style="animation-delay:1.8s; margin-top:20px">
        Tu voto ya está en la urna. Los ganadores se revelan en la gala. 🥂
      </p>
      <div class="aparece" style="animation-delay:2.2s"><button class="btn-fantasma" id="ver">Ver lo que voté</button></div>`);
    setTimeout(() => confeti({ cantidad: 220 }), 500);
    setTimeout(() => confeti({ cantidad: 120, desde: "lados" }), 1400);
    p.querySelector("#ver").onclick = () => entrar(usuario);
  }

  // ── Ya votó ────────────────────────────────────────────────
  async function pantallaYaVoto(votos) {
    const mapa = Object.fromEntries(votos.map((v) => [v.categoria, v.candidato]));
    const filas = CATS.map((c, j) => `
      <div class="fila-resumen ${c.final ? "final" : ""}" style="--i:${j}">
        <span class="ico">${c.icono}</span>
        <div><div class="cat">${escapar(c.titulo)}</div><div class="voto">${escapar(mapa[c.id] || "—")}</div></div>
      </div>`).join("");
    await mostrar(`
      <div class="sello">🗳️</div>
      <h2 class="titulo dorado">${letras("Ya votaste, " + usuario.nombre, 0.5, 0.04)}</h2>
      <p class="subtitulo aparece" style="animation-delay:1.1s">Tus votos quedaron sellados. Nos vemos en la gala.</p>
      <div class="resumen">${filas}</div>`);
  }

  // ── Arranque ───────────────────────────────────────────────
  const guardado = Sesion.actual();
  guardado ? entrar(guardado) : pantallaLogin();
})();
