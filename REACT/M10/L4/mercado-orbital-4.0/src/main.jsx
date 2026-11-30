import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// ===== INICIO · L3, Clase, Ticket 1 =====
import { BrowserRouter } from "react-router";
// ===== FIN · L3, Clase, Ticket 1 =====
import App from "./App.jsx";
import "./App.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        {/* ===== INICIO · L3, Clase, Ticket 1 ===== */}
        <BrowserRouter>
            <App />
        </BrowserRouter>
        {/* ===== FIN · L3, Clase, Ticket 1 ===== */}
    </StrictMode>
);
