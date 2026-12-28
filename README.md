<p align="center">
  <img src="./icon.svg" alt="Ícono de Gala 2026" width="96" />
</p>

<h1 align="center">Gala 2026</h1>

<p align="center">Votación y ceremonia de premios para el grupo de la pichanga.</p>

<p align="center">
  <a href="https://gala2026-balondeoro.netlify.app/">Abrir la web</a> ·
  <a href="#-características">Características</a> ·
  <a href="#-correrlo-en-local">Correrlo en local</a>
</p>

---

## 📖 Descripción

**Gala 2026** es una web para elegir los premios del año entre amigos, desde "La Muralla" hasta el **Balón de Oro**. Cada invitado vota desde su teléfono, y el día de la gala los ganadores se revelan uno a uno en pantalla grande.

**Estado:** en uso, para la gala de 2026.

## ✨ Características

- **Votación**: 18 categorías con todos los amigos como nominados. También puedes votar por ti.
- **Una vez por persona**: el servidor no acepta dos votos en la misma categoría.
- **Borrador**: si cierras la página antes de enviar, tus elecciones siguen ahí.
- **Participación**: antes de empezar, el anfitrión ve quién ya votó.
- **Ceremonia**: nominados, apertura del sobre, ganador con su conteo y palmarés final. Reconoce los empates.
- **Servidor caído**: si no responde, la web lo explica y deja reintentar.

## 🛠️ Hecho con

| Parte | Tecnología |
| --- | --- |
| Web | HTML, CSS y JavaScript, sin frameworks |
| Votos | PocketBase, colección `gala_votos` |
| Publicación | Netlify |

## 💻 Correrlo en local

No hay nada que instalar. Clona el repo y sírvelo con cualquier servidor estático; este necesita **Node.js**:

```bash
git clone https://github.com/matiudev-random/gala_2026.git
cd gala_2026
npx http-server -p 5173 -c-1
```

- **Votación**: http://localhost:5173
- **Ceremonia**: http://localhost:5173/resultados.html (solo el anfitrión)

> En local también se usa el servidor real: un voto enviado queda guardado de verdad.

## ⚙️ Configuración

| Qué cambiar | Dónde |
| --- | --- |
| Invitados y categorías | `js/data.js`. La última categoría es la gran final |
| Servidor y anfitrión | `js/config.js` |

> Define las categorías antes de compartir el enlace: si cambias el `id` de una, sus votos dejan de contar.

El acceso está pensado para un grupo cerrado de amigos y se valida en el navegador: no protege los votos de alguien que sepa buscar. No uses esta base para una votación seria.

## 🗄️ Base de datos

La colección `gala_votos` guarda un registro por voto: `votante`, `categoria`, `candidato` y `created`. Por la API se puede leer y crear, pero no editar ni borrar.

**Crearla, una sola vez:**

1. Entra al panel de PocketBase y abre **Settings → Import collections → Load from JSON file**.
2. Elige `pocketbase/gala_votos.json`.
3. ⚠️ Deja **desmarcada** la opción **Delete missing collections**: borraría las colecciones de las otras apps.
4. Revisa que solo se agregue `gala_votos` y confirma.

**Reiniciar los votos:** en el panel, abre `gala_votos`, selecciona todo y borra. No se puede deshacer.

## 🚢 Publicar

Netlify publica cada cambio que llega a `main`.

## 📁 Estructura

```
gala_2026/
├── css/           # Estilos
├── js/            # Votación, ceremonia, datos y conexión al servidor
└── pocketbase/    # Definición de la colección de votos
```

Los datos del servidor compartido están en [mini-servidor-pocketbase.md](./mini-servidor-pocketbase.md).

---

<p align="center">
  Hecho con ❤️ por <a href="https://matiudev.cl/">matiudev</a> · <a href="https://github.com/matiudev">GitHub</a>
</p>
