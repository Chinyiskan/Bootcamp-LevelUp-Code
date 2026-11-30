import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// ===== INICIO · L3, Clase, Ticket 1 =====
import { BrowserRouter } from "react-router";
// ===== FIN · L3, Clase, Ticket 1 =====
// ===== INICIO · Solución Clase, Ticket 1 =====
import { NaveProvider } from "./context/NaveContext.jsx";
// ===== FIN · Clase, Ticket 1 =====
// ===== INICIO · Solución Tarea, Ticket 1 =====
import { TemaProvider } from "./context/TemaContext.jsx";
// ===== FIN · Tarea, Ticket 1 =====
import App from "./App.jsx";
import "./App.css";
// ===== INICIO · Solución Tarea, Ticket 4 =====
import "./tema.css";
// ===== FIN · Tarea, Ticket 4 =====

createRoot(document.getElementById("root")).render(
    <StrictMode>
        {/* ===== INICIO · L3, Clase, Ticket 1 ===== */}
        <BrowserRouter>
            {/* ===== INICIO · Solución Clase, Ticket 1 ===== */}
            {/* NaveProvider envuelve App: la nave sobrevive al cambiar de página */}
            <NaveProvider>
                {/* ===== INICIO · Solución Tarea, Ticket 1 ===== */}
                <TemaProvider>
                    <App />
                </TemaProvider>
                {/* ===== FIN · Tarea, Ticket 1 ===== */}
            </NaveProvider>
            {/* ===== FIN · Clase, Ticket 1 ===== */}
        </BrowserRouter>
        {/* ===== FIN · L3, Clase, Ticket 1 ===== */}
    </StrictMode>
);
