# Contexto: mini servidor PocketBase de Matías

Este proyecto se conecta a mi mini servidor personal. Usa esta información desde el inicio, sin preguntarme por ella.

## Servidor
- **Qué es:** PocketBase corriendo en mi teléfono secundario, expuesto a internet con ngrok.
- **Versión:** PocketBase **v0.40.4** (usa la API y el SDK compatibles con esta versión).
- **URL base (para el SDK / API):** `https://remindful-tanned-concierge.ngrok-free.dev`
- **Panel de admin:** `https://remindful-tanned-concierge.ngrok-free.dev/_/`
- **API REST:** `https://remindful-tanned-concierge.ngrok-free.dev/api/`
- El link es fijo, no cambia.

## Convención de tablas (colecciones)
- Formato: `nombreapp_nombretabla`, **todo en minúsculas**.
- Ejemplo: `thenics_rutinas`, `thenics_ejercicios`.
- Sin prefijos en mayúsculas ni camelCase.
- El servidor es compartido entre varias apps mías (por ejemplo Thenics), así que **nunca** toques colecciones que no tengan el prefijo de esta app.

## Notas prácticas
- Guarda la URL base en una variable de entorno (ej. `POCKETBASE_URL`), no la escribas fija en el código.
- Al ser ngrok gratuito, las peticiones desde navegador pueden recibir una página de advertencia; agrega el header `ngrok-skip-browser-warning: true` en las llamadas.
- Si el servidor no responde, probablemente el teléfono está apagado o sin conexión: maneja ese error con un mensaje claro en vez de romper la app.
- Antes de crear colecciones nuevas, propónme el esquema (nombres con el prefijo de la app, campos y reglas de acceso).

## Datos de esta app
- Nombre de la app / prefijo de tablas: `__________` (completar)
