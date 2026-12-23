import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { migreerLokaleGegevens } from "../lib/migratie";
import { supabase } from "../lib/supabase";
import {
  actieNaarDatabase,
  actieVanDatabase,
  ideeNaarDatabase,
  ideeVanDatabase,
} from "../lib/rijen";

const IdeeenContext = createContext(null);

function meldingVanFout(error) {
  const tekst = error && error.message ? error.message : "";

  if (
    tekst.includes("row-level security") ||
    tekst.includes("JWT") ||
    error?.code === "42501" ||
    error?.code === "PGRST301"
  ) {
    return "Log in om dit op te slaan. Zonder login mag je ideeën alleen bekijken.";
  }

  if (tekst.includes("voortgang")) {
    return "De voortgang kon niet worden opgeslagen. De nieuwe kolommen staan nog niet in Supabase.";
  }

  if (tekst.includes("informatiehouder")) {
    return "De informatiehouder kon niet worden opgeslagen. De nieuwe kolom staat nog niet in Supabase.";
  }

  return "De bewerking is niet gelukt. Probeer het opnieuw.";
}

export function IdeeenProvider({ children }) {
  const { gebruiker, laden: authLaden } = useAuth();
  const [ideeen, setIdeeen] = useState([]);
  const [acties, setActies] = useState([]);
  const [actiesLaden, setActiesLaden] = useState(false);
  const gebruikerId = gebruiker ? gebruiker.id : null;
  const [actieveGebruikerId, setActieveGebruikerId] = useState(gebruikerId);
  const [wachtIdeeen, setWachtIdeeen] = useState({});
  const [wachtActies, setWachtActies] = useState({});
  const [fout, setFout] = useState("");
  const [migratieBezig, setMigratieBezig] = useState(false);
  const [migratieResultaat, setMigratieResultaat] = useState(null);

  if (actieveGebruikerId !== gebruikerId) {
    setActieveGebruikerId(gebruikerId);

    if (!gebruikerId) {
      setActies([]);
      setActiesLaden(false);
    }
  }

  useEffect(() => {
    let actief = true;

    async function laden() {
      const { data, error } = await supabase.from("ideeen").select("*");

      if (!actief) {
        return;
      }

      if (error) {
        setFout(meldingVanFout(error));
        return;
      }

      setIdeeen((data ?? []).map(ideeVanDatabase));
    }

    laden();

    return () => {
      actief = false;
    };
  }, []);

  useEffect(() => {
    if (authLaden) {
      return undefined;
    }

    if (!gebruiker) {
      setActies([]);
      setActiesLaden(false);
      return undefined;
    }

    let actief = true;
    setActiesLaden(true);

    async function laden() {
      const { data, error } = await supabase.from("acties").select("*");

      if (!actief) {
        return;
      }

      setActiesLaden(false);

      if (error) {
        setActies([]);
        setFout(meldingVanFout(error));
        return;
      }

      setActies((data ?? []).map(actieVanDatabase));
    }

    laden();

    return () => {
      actief = false;
    };
  }, [gebruiker, authLaden]);

  function vereisLogin(melding) {
    if (gebruiker) {
      return true;
    }

    setFout(melding);
    return false;
  }

  async function ideeToevoegen(invoer) {
    if (!vereisLogin("Log in om een idee toe te voegen.")) {
      return null;
    }

    const { data, error } = await supabase
      .from("ideeen")
      .insert(ideeNaarDatabase(invoer))
      .select()
      .single();

    if (error) {
      setFout(meldingVanFout(error));
      return null;
    }

    setFout("");
    setIdeeen((lijst) => [...lijst, ideeVanDatabase(data)]);
    return data.id;
  }

  async function ideeWijzigen(id, invoer) {
    if (!vereisLogin("Log in om een idee te wijzigen.")) {
      return false;
    }

    const huidig = ideeen.find((idee) => idee.id === id);

    if (!huidig) {
      setFout("Dit idee is niet gevonden.");
      return false;
    }

    const statusGewijzigd = invoer.status !== undefined && invoer.status !== huidig.status;
    const rij = ideeNaarDatabase({ ...huidig, ...invoer, id });
    delete rij.id;

    const { data, error } = await supabase.from("ideeen").update(rij).eq("id", id).select().single();

    if (error) {
      setFout(meldingVanFout(error));
      return false;
    }

    setFout("");
    setIdeeen((lijst) => lijst.map((idee) => (idee.id === id ? ideeVanDatabase(data) : idee)));

    if (statusGewijzigd) {
      setWachtIdeeen((huidigWacht) => ({ ...huidigWacht, [id]: true }));
    }

    return true;
  }

  function ideeBevestigen(id) {
    setWachtIdeeen((huidigWacht) => ({ ...huidigWacht, [id]: false }));
  }

  async function ideeVerwijderen(id) {
    if (!vereisLogin("Log in om een idee te verwijderen.")) {
      return;
    }

    const { error } = await supabase.from("ideeen").delete().eq("id", id);

    if (error) {
      setFout(meldingVanFout(error));
      return;
    }

    setFout("");
    setIdeeen((lijst) => lijst.filter((idee) => idee.id !== id));
    setActies((lijst) => lijst.filter((actie) => actie.ideeId !== id));
  }

  async function actieToevoegen(ideeId, invoer) {
    if (!vereisLogin("Log in om een actie toe te voegen.")) {
      return null;
    }

    const { data, error } = await supabase
      .from("acties")
      .insert(actieNaarDatabase({ ...invoer, ideeId }))
      .select()
      .single();

    if (error) {
      setFout(meldingVanFout(error));
      return null;
    }

    setFout("");
    setActies((lijst) => [...lijst, actieVanDatabase(data)]);
    return data.id;
  }

  async function actieWijzigen(id, invoer) {
    if (!vereisLogin("Log in om een actie te wijzigen.")) {
      return;
    }

    const huidig = acties.find((actie) => actie.id === id);

    if (!huidig) {
      setFout("Deze actie is niet gevonden.");
      return;
    }

    const statusGewijzigd = invoer.status !== undefined && invoer.status !== huidig.status;
    const rij = actieNaarDatabase({ ...huidig, ...invoer, id });
    delete rij.id;

    const { data, error } = await supabase.from("acties").update(rij).eq("id", id).select().single();

    if (error) {
      setFout(meldingVanFout(error));
      return;
    }

    setFout("");
    setActies((lijst) => lijst.map((actie) => (actie.id === id ? actieVanDatabase(data) : actie)));

    if (statusGewijzigd) {
      setWachtActies((huidigWacht) => ({ ...huidigWacht, [id]: true }));
    }
  }

  function actieBevestigen(id) {
    setWachtActies((huidigWacht) => ({ ...huidigWacht, [id]: false }));
  }

  async function actieAfronden(id) {
    if (!vereisLogin("Log in om een actie af te ronden.")) {
      return;
    }

    const huidig = acties.find((actie) => actie.id === id);

    if (!huidig) {
      setFout("Deze actie is niet gevonden.");
      return;
    }

    const rij = actieNaarDatabase({ ...huidig, status: "Afgerond", id });
    delete rij.id;

    const { data, error } = await supabase.from("acties").update(rij).eq("id", id).select().single();

    if (error) {
      setFout(meldingVanFout(error));
      return;
    }

    setFout("");
    setActies((lijst) => lijst.map((actie) => (actie.id === id ? actieVanDatabase(data) : actie)));
    setWachtActies((huidigWacht) => ({ ...huidigWacht, [id]: true }));
  }

  async function verversLijsten() {
    const ideeenResultaat = await supabase.from("ideeen").select("*");

    if (!ideeenResultaat.error) {
      setIdeeen((ideeenResultaat.data ?? []).map(ideeVanDatabase));
    }

    if (!gebruiker) {
      return;
    }

    const actiesResultaat = await supabase.from("acties").select("*");

    if (!actiesResultaat.error) {
      setActies((actiesResultaat.data ?? []).map(actieVanDatabase));
    }
  }

  async function lokaleGegevensMigreren() {
    if (!vereisLogin("Log in om de lokale gegevens te migreren.")) {
      return null;
    }

    setMigratieBezig(true);
    setMigratieResultaat(null);

    try {
      const resultaat = await migreerLokaleGegevens(supabase);
      setMigratieResultaat(resultaat);

      if (resultaat.ideeen.ingevoegd > 0 || resultaat.acties.ingevoegd > 0) {
        await verversLijsten();
      }

      setFout("");
      return resultaat;
    } catch {
      setFout("De migratie is niet gelukt. De lokale backup is ongewijzigd.");
      return null;
    } finally {
      setMigratieBezig(false);
    }
  }

  async function actieVerwijderen(id) {
    if (!vereisLogin("Log in om een actie te verwijderen.")) {
      return;
    }

    const { error } = await supabase.from("acties").delete().eq("id", id);

    if (error) {
      setFout(meldingVanFout(error));
      return;
    }

    setFout("");
    setActies((lijst) => lijst.filter((actie) => actie.id !== id));
  }

  const ideeenMetWacht = ideeen.map((idee) => ({
    ...idee,
    wachtOpBevestiging: Boolean(wachtIdeeen[idee.id]),
  }));

  const actiesMetWacht = acties.map((actie) => ({
    ...actie,
    wachtOpBevestiging: Boolean(wachtActies[actie.id]),
  }));

  const waarde = {
    ideeen: ideeenMetWacht,
    acties: actiesMetWacht,
    actiesLaden,
    fout,
    migratieBezig,
    migratieResultaat,
    lokaleGegevensMigreren,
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
