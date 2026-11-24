import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import ActieDetail from "./pages/ActieDetail/ActieDetail";
import ActiesOverzicht from "./pages/ActiesOverzicht/ActiesOverzicht";
import IdeeenOverzicht from "./pages/IdeeenOverzicht/IdeeenOverzicht";
import IdeeDetail from "./pages/IdeeDetail/IdeeDetail";
import NieuwIdee from "./pages/NieuwIdee/NieuwIdee";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<IdeeenOverzicht />} />
        <Route path="/acties" element={<ActiesOverzicht />} />
        <Route path="/nieuw" element={<NieuwIdee />} />
        <Route path="/ideeen/:id" element={<IdeeDetail />} />
        <Route path="/ideeen/:id/acties/:actieId" element={<ActieDetail />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  );
}

export default App;
