import { createContext, useContext, useEffect, useState } from "react";
import { bewaarGegevens, laadGegevens, nieuwId, volgendActienummer } from "../helpers/opslag";

const IdeeenContext = createContext(null);

export function IdeeenProvider({ children }) {
  // Data ophalen bij het laden van de pagina
  const [gegevens, setGegevens] = useState(() => laadGegevens());

  // Bewaren zodra ideeën of acties wijzigen
  useEffect(() => {
    bewaarGegevens(gegevens);
  }, [gegevens]);

  function ideeToevoegen(invoer) {
    const id = nieuwId();

    setGegevens((huidig) => {
      const idee = {
        id,
        actienummer: volgendActienummer(huidig.ideeen),
        ...invoer,
      };

      return {
        ...huidig,
        ideeen: [...huidig.ideeen, idee],
      };
    });

    return id;
  }

  function ideeWijzigen(id, invoer) {
    setGegevens((huidig) => ({
      ...huidig,
      ideeen: huidig.ideeen.map((idee) => {
        if (idee.id !== id) {
          return idee;
        }
        return { ...idee, ...invoer };
      }),
    }));
  }

  function actieToevoegen(ideeId, invoer) {
    const id = nieuwId();

    setGegevens((huidig) => ({
      ...huidig,
      acties: [
        ...huidig.acties,
        {
          id,
          ideeId,
          ...invoer,
        },
      ],
    }));
  }

  function actieWijzigen(id, invoer) {
    setGegevens((huidig) => ({
      ...huidig,
      acties: huidig.acties.map((actie) => {
        if (actie.id !== id) {
          return actie;
        }
        return { ...actie, ...invoer };
      }),
    }));
  }

  function actieAfronden(id) {
    setGegevens((huidig) => ({
      ...huidig,
      acties: huidig.acties.map((actie) => {
        if (actie.id !== id) {
          return actie;
        }
        return { ...actie, status: "Afgerond" };
      }),
    }));
  }

  const waarde = {
    ideeen: gegevens.ideeen,
    acties: gegevens.acties,
    ideeToevoegen,
    ideeWijzigen,
    actieToevoegen,
    actieWijzigen,
    actieAfronden,
  };

  return <IdeeenContext.Provider value={waarde}>{children}</IdeeenContext.Provider>;
}

export function useIdeeen() {
  return useContext(IdeeenContext);
}
