import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// ===== INICIO · Solución Clase, Ticket 1 =====
import { BrowserRouter } from "react-router";
// ===== FIN · Clase, Ticket 1 =====
import App from "./App.jsx";
import "./App.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        {/* ===== INICIO · Solución Clase, Ticket 1 ===== */}
        <BrowserRouter>
            <App />
        </BrowserRouter>
        {/* ===== FIN · Clase, Ticket 1 ===== */}
    </StrictMode>
);
