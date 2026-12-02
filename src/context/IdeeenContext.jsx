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
        const statusGewijzigd = invoer.status !== undefined && invoer.status !== idee.status;
        return {
          ...idee,
          ...invoer,
          wachtOpBevestiging: statusGewijzigd ? true : idee.wachtOpBevestiging,
        };
      }),
    }));
  }

  function ideeBevestigen(id) {
    setGegevens((huidig) => ({
      ...huidig,
      ideeen: huidig.ideeen.map((idee) => {
        if (idee.id !== id) {
          return idee;
        }
        return { ...idee, wachtOpBevestiging: false };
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

    return id;
  }

  function actieWijzigen(id, invoer) {
    setGegevens((huidig) => ({
      ...huidig,
      acties: huidig.acties.map((actie) => {
        if (actie.id !== id) {
          return actie;
        }
        const statusGewijzigd = invoer.status !== undefined && invoer.status !== actie.status;
        return {
          ...actie,
          ...invoer,
          wachtOpBevestiging: statusGewijzigd ? true : actie.wachtOpBevestiging,
        };
      }),
    }));
  }

  function actieBevestigen(id) {
    setGegevens((huidig) => ({
      ...huidig,
      acties: huidig.acties.map((actie) => {
        if (actie.id !== id) {
          return actie;
        }
        return { ...actie, wachtOpBevestiging: false };
      }),
    }));
  }

  function ideeVerwijderen(id) {
    setGegevens((huidig) => ({
      ideeen: huidig.ideeen.filter((idee) => idee.id !== id),
      acties: huidig.acties.filter((actie) => actie.ideeId !== id),
    }));
  }

  function actieVerwijderen(id) {
    setGegevens((huidig) => ({
      ...huidig,
      acties: huidig.acties.filter((actie) => actie.id !== id),
    }));
  }

  function actieAfronden(id) {
    setGegevens((huidig) => ({
      ...huidig,
      acties: huidig.acties.map((actie) => {
        if (actie.id !== id) {
          return actie;
        }
        return { ...actie, status: "Afgerond", wachtOpBevestiging: true };
      }),
    }));
  }

  const waarde = {
    ideeen: gegevens.ideeen,
    acties: gegevens.acties,
    ideeToevoegen,
    ideeWijzigen,
    ideeBevestigen,
    ideeVerwijderen,
    actieToevoegen,
    actieWijzigen,
    actieBevestigen,
    actieAfronden,
    actieVerwijderen,
  };

  return <IdeeenContext.Provider value={waarde}>{children}</IdeeenContext.Provider>;
}

export function useIdeeen() {
  return useContext(IdeeenContext);
}
