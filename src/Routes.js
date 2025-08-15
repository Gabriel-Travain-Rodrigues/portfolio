import Inicio from "./paginas/Inicio";
import SobreMim from "./paginas/SobreMim";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Menu from "./componentes/Menu";
import Banner from "./componentes/Banner";
import Rodape from "./componentes/Rodape";

function AppRoutes() {
  return (
    
    <BrowserRouter >
    <Menu />
    <Banner />
      <Routes>
        <Route path="/" element={<Inicio /> } />
        <Route path="/sobremim" element={<SobreMim />} />
        <Route path="*" element={<div>Página não encontrada</div>} />
      </Routes>
      <Rodape />
    </BrowserRouter>
  );
}

export default AppRoutes;
