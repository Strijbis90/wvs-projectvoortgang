import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import VoortgangBalk from "../VoortgangBalk/VoortgangBalk";
import { begrensVoortgang } from "../../helpers/voortgang";
import styles from "./VoortgangInstellen.module.scss";

function VoortgangInstellen({ idee, magWijzigen, onOpslaan }) {
  const [percentage, setPercentage] = useState(begrensVoortgang(idee.voortgang));
  const [bezig, setBezig] = useState(false);
  const [melding, setMelding] = useState("");

  useEffect(() => {
    setPercentage(begrensVoortgang(idee.voortgang));
  }, [idee.id, idee.voortgang]);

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
        <p className={styles.login}>
          <Link to="/inloggen">Log in</Link> om de voortgang te wijzigen.
        </p>
      )}
    </section>
  );
}

export default VoortgangInstellen;
