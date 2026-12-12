// Acceso a PocketBase (API REST de v0.40) con manejo de servidor caído.
(function () {
  const { POCKETBASE_URL, COLECCION_VOTOS } = window.GALA_CONFIG;
  const BASE = `${POCKETBASE_URL}/api/collections/${COLECCION_VOTOS}/records`;

  class ServidorCaido extends Error {
    constructor() {
      super("El servidor de la gala no responde. Puede que esté apagado o sin conexión; inténtalo en unos minutos.");
      this.name = "ServidorCaido";
    }
  }

  async function pedir(url, opciones = {}) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 15000);
    let res;
    try {
      res = await fetch(url, {
        ...opciones,
        signal: ctrl.signal,
        headers: {
          "ngrok-skip-browser-warning": "true",
          "Content-Type": "application/json",
          ...(opciones.headers || {}),
        },
      });
    } catch (e) {
      throw new ServidorCaido();
    } finally {
      clearTimeout(t);
    }
    // Si el teléfono está apagado, ngrok responde con una página HTML de error.
    const tipo = res.headers.get("content-type") || "";
    if (!tipo.includes("application/json")) throw new ServidorCaido();
    const cuerpo = await res.json();
    if (!res.ok) {
      const err = new Error(cuerpo.message || `Error ${res.status}`);
      err.status = res.status;
      err.datos = cuerpo.data;
      throw err;
    }
    return cuerpo;
  }

  async function votosDe(votante) {
    const filtro = encodeURIComponent(`votante='${votante}'`);
    const r = await pedir(`${BASE}?filter=${filtro}&perPage=200&skipTotal=1`);
    return r.items;
  }

  async function todosLosVotos() {
    let pagina = 1, items = [];
    while (true) {
      const r = await pedir(`${BASE}?perPage=500&page=${pagina}&sort=created`);
      items = items.concat(r.items);
      if (pagina >= r.totalPages) break;
      pagina++;
    }
    return items;
  }

  async function guardarVoto(votante, categoria, candidato) {
    try {
      return await pedir(BASE, { method: "POST", body: JSON.stringify({ votante, categoria, candidato }) });
    } catch (e) {
      // 400 por el índice único = ese voto ya estaba guardado: no es un error para nosotros.
      if (e.status === 400) return null;
      throw e;
    }
  }

  window.GalaAPI = { votosDe, todosLosVotos, guardarVoto, ServidorCaido };
})();

// Credenciales y sesión (todo local, a propósito: grupo cerrado de amigos).
window.GalaSesion = {
  validar(email, password) {
    const e = email.trim().toLowerCase();
    return window.GALA_VOTANTES.find((v) => v.email === e && v.password === password.trim()) || null;
  },
  actual() {
    const id = localStorage.getItem("gala_sesion");
    return window.GALA_VOTANTES.find((v) => v.id === id) || null;
  },
  guardar(v) { localStorage.setItem("gala_sesion", v.id); },
  cerrar() { localStorage.removeItem("gala_sesion"); },
};
