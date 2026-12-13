import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { FilterProvider } from "./context/FilterContext.jsx";
import { IdeeenProvider } from "./context/IdeeenContext.jsx";
import SupabaseTest from "./lib/SupabaseTest.jsx";
import "./styles/global.scss";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SupabaseTest />
    <BrowserRouter>
      <AuthProvider>
        <IdeeenProvider>
          <FilterProvider>
            <App />
          </FilterProvider>
        </IdeeenProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
