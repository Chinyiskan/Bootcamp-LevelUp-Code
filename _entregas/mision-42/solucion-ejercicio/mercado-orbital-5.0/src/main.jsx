import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// ===== INICIO · L3, Clase, Ticket 1 =====
import { BrowserRouter } from "react-router";
// ===== FIN · L3, Clase, Ticket 1 =====
// ===== INICIO · Solución Clase, Ticket 1 =====
import { NaveProvider } from "./context/NaveContext.jsx";
// ===== FIN · Clase, Ticket 1 =====
import App from "./App.jsx";
import "./App.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        {/* ===== INICIO · L3, Clase, Ticket 1 ===== */}
        <BrowserRouter>
            {/* ===== INICIO · Solución Clase, Ticket 1 ===== */}
            {/* NaveProvider envuelve App: la nave sobrevive al cambiar de página */}
            <NaveProvider>
                <App />
            </NaveProvider>
            {/* ===== FIN · Clase, Ticket 1 ===== */}
        </BrowserRouter>
        {/* ===== FIN · L3, Clase, Ticket 1 ===== */}
    </StrictMode>
);
