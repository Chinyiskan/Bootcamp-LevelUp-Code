# Respuestas (Ticket 5)

1. Llave que va en el `.env` del front: publishable (antes llamada anon). Llave que nunca va ahí: service_role (secret).
2. Si una tabla tiene RLS activado y no tiene política de SELECT, Supabase devuelve una lista vacía, sin error.
3. Hay que reiniciar `pnpm dev` después de cambiar el `.env` porque Vite lee ese archivo solo al arrancar.
