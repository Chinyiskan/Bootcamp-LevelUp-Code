import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { PilotoProvider } from "./context/PilotoContext.jsx";
import App from "./App.jsx";
import "./App.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <PilotoProvider>
                <App />
            </PilotoProvider>
        </BrowserRouter>
    </StrictMode>
);
