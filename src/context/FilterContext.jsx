import { createContext, useContext, useState } from "react";

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const [ideeZoekterm, setIdeeZoekterm] = useState("");
  const [ideeStatus, setIdeeStatus] = useState("Alle");
  const [ideePrioriteit, setIdeePrioriteit] = useState("Alle");
  const [actieZoekterm, setActieZoekterm] = useState("");
  const [actieStatus, setActieStatus] = useState("Alle");
  const [actieActiehouder, setActieActiehouder] = useState("Alle");

  const waarde = {
    ideeZoekterm,
    setIdeeZoekterm,
    ideeStatus,
    setIdeeStatus,
    ideePrioriteit,
    setIdeePrioriteit,
    actieZoekterm,
    setActieZoekterm,
    actieStatus,
    setActieStatus,
    actieActiehouder,
    setActieActiehouder,
  };

  return <FilterContext.Provider value={waarde}>{children}</FilterContext.Provider>;
}

export function useFilters() {
  return useContext(FilterContext);
}
