// ===== INICIO · L1, Clase, Ticket 1 =====
import { createClient } from "@supabase/supabase-js";

// Vite lee el archivo .env y deja los valores en import.meta.env.
// Solo pasan al navegador las variables que empiezan por VITE_, y por eso son públicas.
const url = import.meta.env.VITE_SUPABASE_URL;
const llave = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(url, llave);
// ===== FIN · L1, Clase, Ticket 1 =====
