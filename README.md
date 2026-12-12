# Gala 2026 · Votaciones

Web estática (HTML + CSS + JS) para votar los premios de la gala. Guarda los votos en PocketBase (colección `gala_votos`).

## Páginas
- `index.html`: login y votación (cada amigo vota una sola vez).
- `resultados.html`: la ceremonia, solo para `matias@gala2026.com`. Muestra quién votó y revela los ganadores uno a uno.

## Credenciales
Email `<nombre>@gala2026.com`, contraseña `<nombre>2026`:
matias, pancho, diego, omar, javi, erick, gotigoti, joako, pato, dikson, lalo.

## Dónde se cambia cada cosa
- Amigos y categorías: `js/data.js` (la última categoría es la gran final).
- URL del servidor: `js/config.js`.

> Si cambias el `id` de una categoría después de que la gente vote, sus votos dejan de contar para esa categoría. Cierra las categorías antes de pasar el link.

## 1. Crear la colección en PocketBase (una sola vez)
1. Entra a `https://remindful-tanned-concierge.ngrok-free.dev/_/`
2. **Settings → Import collections → Load from JSON file** y elige `pocketbase/gala_votos.json`.
3. ⚠️ **Deja DESMARCADA la opción "Delete missing collections"**, que borraría las colecciones de tus otras apps (Thenics, etc.).
4. Revisa que solo diga que se agrega `gala_votos` y confirma.

## 2. Publicado en Netlify
- Web: <https://gala2026-balondeoro.netlify.app>
- Panel: <https://app.netlify.com/projects/gala2026-balondeoro> (site id `ec14dfdf-b0f3-4bb9-ae41-1d5f81d21789`)
- Se publica solo `index.html`, `resultados.html`, `css/` y `js/`, no este README ni `pocketbase/`. Después de cambiar algo hay que volver a publicar.

## Probar en local
```powershell
npx http-server -p 5173 -c-1
```

## Reiniciar votos (antes de la gala)
En el panel de admin → colección `gala_votos` → selecciona todo → borrar.
