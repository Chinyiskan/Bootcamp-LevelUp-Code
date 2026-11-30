import { Routes, Route } from "react-router";
import Tablero from "./components/Tablero.jsx";
import PaginaMision from "./pages/PaginaMision.jsx";

// El piloto vive aquí, en App. Quien lo necesite lo recibe por props.
const piloto = { nombre: "Lía", rango: "Cadete" };

function App() {
    return (
        <Routes>
            <Route path="/" element={<Tablero piloto={piloto} />} />
            <Route path="mision/:id" element={<PaginaMision piloto={piloto} />} />
        </Routes>
    );
}

export default App;
