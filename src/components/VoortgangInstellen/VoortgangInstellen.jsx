import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import VoortgangBalk from "../VoortgangBalk/VoortgangBalk";
import { begrensVoortgang } from "../../helpers/voortgang";
import styles from "./VoortgangInstellen.module.scss";

function VoortgangInstellen({ idee, magWijzigen, onOpslaan }) {
  const [percentage, setPercentage] = useState(begrensVoortgang(idee.voortgang));
  const [toelichting, setToelichting] = useState(idee.voortgangToelichting ?? "");
  const [bezig, setBezig] = useState(false);
  const [melding, setMelding] = useState("");

  useEffect(() => {
    setPercentage(begrensVoortgang(idee.voortgang));
    setToelichting(idee.voortgangToelichting ?? "");
  }, [idee.id, idee.voortgang, idee.voortgangToelichting]);

  function wijzigPercentage(waarde) {
    setMelding("");
    setPercentage(begrensVoortgang(waarde));
  }

  async function opslaan(event) {
    event.preventDefault();
    setBezig(true);
    setMelding("");

    const gelukt = await onOpslaan({
      voortgang: begrensVoortgang(percentage),
      voortgangToelichting: toelichting.trim(),
    });

    setBezig(false);

    if (gelukt) {
      setMelding("Voortgang opgeslagen.");
    }
  }

  return (
    <section className={styles.blok}>
      <h2>Voortgangspercentage</h2>
      <VoortgangBalk percentage={magWijzigen ? percentage : idee.voortgang} />
      {magWijzigen ? (
        <form className={styles.formulier} onSubmit={opslaan}>
          <div className={styles.regel}>
            <label className={styles.label} htmlFor="voortgang-schuif">
              Percentage
            </label>
            <input
              className={styles.schuif}
              id="voortgang-schuif"
              type="range"
              min="0"
              max="100"
              step="1"
              value={begrensVoortgang(percentage)}
              onChange={(event) => wijzigPercentage(event.target.value)}
            />
            <input
              className={styles.getal}
              id="voortgang-getal"
              type="number"
              min="0"
              max="100"
              step="1"
              aria-label="Percentage als getal"
              value={percentage}
              onChange={(event) => wijzigPercentage(event.target.value)}
            />
          </div>
          <div className={styles.veld}>
            <label className={styles.label} htmlFor="voortgang-toelichting">
              Toelichting op de voortgang
            </label>
            <textarea
              className={styles.tekstvak}
              id="voortgang-toelichting"
              value={toelichting}
              onChange={(event) => {
                setMelding("");
                setToelichting(event.target.value);
              }}
            />
          </div>
          <button className={styles.opslaan} type="submit" disabled={bezig}>
            {bezig ? "Bezig met opslaan..." : "Voortgang opslaan"}
          </button>
          {melding ? (
            <p className={styles.melding} role="status">
              {melding}
            </p>
          ) : null}
        </form>
      ) : (
        <>
          <p className={styles.leesLabel}>Toelichting op de voortgang</p>
          <p className={styles.toelichting}>{toelichting.trim() === "" ? "Niet ingevuld" : toelichting}</p>
          <p className={styles.login}>
            <Link to="/inloggen">Log in</Link> om de voortgang te wijzigen.
          </p>
        </>
      )}
    </section>
  );
}

export default VoortgangInstellen;
