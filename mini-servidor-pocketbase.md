# Contexto: mini servidor PocketBase de Matías

Este proyecto se conecta a mi mini servidor personal. Usa esta información desde el inicio, sin preguntarme por ella.

## Servidor
- **Qué es:** «PhoneBox», un Poco X3 Pro con Linux (Nura, ex postmarketOS) siempre enchufado en mi casa, con PocketBase como servicio. Publicado en internet con Cloudflare Tunnel (desde diciembre de 2026; antes era Termux + ngrok).
- **Versión:** PocketBase **oficial v0.40.6** (usa la API y el SDK compatibles con v0.40).
- **URL base (para el SDK / API):** `https://api.matiudev.cl`
- **Panel de admin:** `https://api.matiudev.cl/_/`
- **API REST:** `https://api.matiudev.cl/api/`
- El link es fijo, no cambia. HTTPS con certificado de Cloudflare.

## Convención de tablas (colecciones)
- Formato: `nombreapp_nombretabla`, **todo en minúsculas**.
- Ejemplo: `nova_items`, `marvel_titulos`, `ganancia_dias`.
- Sin prefijos en mayúsculas ni camelCase.
- El servidor es compartido entre varias apps mías, así que **nunca** toques colecciones que no tengan el prefijo de esta app.

## Notas prácticas
- Guarda la URL base en una sola variable de configuración (ej. `POCKETBASE_URL`), no la repitas por el código.
- No hace falta ningún header especial (ya no hay ngrok).
- Si el servidor no responde (el teléfono apagado o sin internet), Cloudflare devuelve una página HTML de error (502/530): maneja ese caso con un mensaje claro en vez de romper la app.
- Antes de crear colecciones nuevas, propónme el esquema (nombres con el prefijo de la app, campos y reglas de acceso).
- Se respalda solo: PocketBase hace un respaldo cada noche y una tarea lo copia a Google Drive.

## Datos de esta app
- Nombre de la app / prefijo de tablas: `gala` (colección `gala_votos`)
