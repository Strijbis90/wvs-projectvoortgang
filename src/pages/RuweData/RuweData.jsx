import { useEffect, useState } from "react";
import ActiesAfgeschermd from "../../components/ActiesAfgeschermd/ActiesAfgeschermd";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { actieVanDatabase, ideeVanDatabase } from "../../lib/rijen";
import { ruweTekst } from "./ruweTekst";
import styles from "./RuweData.module.scss";

function RuweData() {
  const { gebruiker, laden: authLaden } = useAuth();
  const [tekst, setTekst] = useState("");
  const [laden, setLaden] = useState(false);
  const [fout, setFout] = useState("");
  const [kopie, setKopie] = useState(null);

  useEffect(() => {
    if (authLaden) {
      return undefined;
    }

    if (!gebruiker) {
      setTekst("");
      setLaden(false);
      setFout("");
      setKopie(null);
      return undefined;
    }

    let actief = true;
    setLaden(true);
    setFout("");
    setKopie(null);

    async function ophalen() {
      const ideeenResultaat = await supabase.from("ideeen").select("*");

      if (!actief) {
        return;
      }

      if (ideeenResultaat.error) {
        setTekst("");
        setFout("De gegevens konden niet worden opgehaald. Probeer het opnieuw.");
        setLaden(false);
        return;
      }

      const actiesResultaat = await supabase.from("acties").select("*");

      if (!actief) {
        return;
      }

      if (actiesResultaat.error) {
        setTekst("");
        setFout("De gegevens konden niet worden opgehaald. Probeer het opnieuw.");
        setLaden(false);
        return;
      }

      setTekst(
        ruweTekst(
          (ideeenResultaat.data ?? []).map(ideeVanDatabase),
          (actiesResultaat.data ?? []).map(actieVanDatabase),
        ),
      );
      setLaden(false);
    }

    ophalen();

    return () => {
      actief = false;
    };
  }, [gebruiker, authLaden]);

  async function kopieer() {
    try {
      await navigator.clipboard.writeText(tekst);
      setKopie({ tekst: "Gekopieerd.", gelukt: true });
    } catch {
      setKopie({ tekst: "Kopiëren is niet gelukt.", gelukt: false });
    }
  }

  if (authLaden || (gebruiker && laden)) {
    return (
      <section>
        <h1>Ruwe data</h1>
        <p className={styles.leeg}>Gegevens laden...</p>
      </section>
    );
  }

  if (!gebruiker) {
    return (
      <section>
        <h1>Ruwe data</h1>
        <p className={styles.intro}>Alle ideeën met hun acties, als tekst om te kopiëren.</p>
        <ActiesAfgeschermd />
      </section>
    );
  }

  return (
    <section>
      <h1>Ruwe data</h1>
      <p className={styles.intro}>Alle ideeën met hun acties, als tekst om te kopiëren.</p>
      {fout ? (
        <p className={styles.fout} role="alert">
          {fout}
        </p>
      ) : (
        <>
          <button className={styles.knop} type="button" onClick={kopieer} disabled={tekst === ""}>
            Kopieer ruwe data
          </button>
          {kopie ? (
            <p className={kopie.gelukt ? styles.melding : styles.fout} role={kopie.gelukt ? "status" : "alert"}>
              {kopie.tekst}
            </p>
          ) : null}
          {tekst === "" ? (
            <p className={styles.leeg}>Geen ideeën gevonden.</p>
          ) : (
            <pre className={styles.tekst}>{tekst}</pre>
          )}
        </>
      )}
    </section>
  );
}

export default RuweData;
