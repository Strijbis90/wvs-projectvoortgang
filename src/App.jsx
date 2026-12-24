import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import ActieDetail from "./pages/ActieDetail/ActieDetail";
import ActiesOverzicht from "./pages/ActiesOverzicht/ActiesOverzicht";
import IdeeenOverzicht from "./pages/IdeeenOverzicht/IdeeenOverzicht";
import IdeeDetail from "./pages/IdeeDetail/IdeeDetail";
import Inloggen from "./pages/Inloggen/Inloggen";
import NieuwIdee from "./pages/NieuwIdee/NieuwIdee";
import RuweData from "./pages/RuweData/RuweData";
import GebundeldeIdeeen from "./pages/GebundeldeIdeeen/GebundeldeIdeeen";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<IdeeenOverzicht />} />
        <Route path="/gebundelde-ideeen" element={<GebundeldeIdeeen />} />
        <Route path="/acties" element={<ActiesOverzicht />} />
        <Route path="/ruwe-data" element={<RuweData />} />
        <Route path="/nieuw" element={<NieuwIdee />} />
        <Route path="/inloggen" element={<Inloggen />} />
        <Route path="/ideeen/:id" element={<IdeeDetail />} />
        <Route path="/ideeen/:id/acties/:actieId" element={<ActieDetail />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  );
}

export default App;
