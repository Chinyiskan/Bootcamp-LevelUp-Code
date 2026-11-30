import { Routes, Route } from "react-router";
import Tablero from "./components/Tablero.jsx";
import PaginaMision from "./pages/PaginaMision.jsx";

// App ya no guarda al piloto: lo guarda PilotoProvider
function App() {
    return (
        <Routes>
            <Route path="/" element={<Tablero />} />
            <Route path="mision/:id" element={<PaginaMision />} />
        </Routes>
    );
}

export default App;
