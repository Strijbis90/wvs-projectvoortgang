import { useState } from "react";
import { IDEE_STATUSSEN, PRIORITEITEN } from "../../helpers/keuzes";
import styles from "./IdeeFormulier.module.scss";

function IdeeFormulier({ beginwaarden, onOpslaan, onAnnuleren, submitLabel, titel }) {
  const [onderwerp, setOnderwerp] = useState(beginwaarden.onderwerp);
  const [toelichting, setToelichting] = useState(beginwaarden.toelichting);
  const [eigenaar, setEigenaar] = useState(beginwaarden.eigenaar);
  const [actiehouder, setActiehouder] = useState(beginwaarden.actiehouder || "");
  const [informatiehouder, setInformatiehouder] = useState(beginwaarden.informatiehouder || "");
  const [winst, setWinst] = useState(beginwaarden.winst);
  const [obstakels, setObstakels] = useState(beginwaarden.obstakels);
  const [status, setStatus] = useState(beginwaarden.status);
  const [prioriteit, setPrioriteit] = useState(beginwaarden.prioriteit);
  const [fout, setFout] = useState("");

  function verwerkSubmit(event) {
    event.preventDefault();

    if (onderwerp.trim() === "" || eigenaar.trim() === "") {
      setFout("Vul een onderwerp in en wie het idee heeft aangeleverd.");
      return;
    }

    onOpslaan({
      onderwerp: onderwerp.trim(),
      toelichting: toelichting.trim(),
      eigenaar: eigenaar.trim(),
      actiehouder: actiehouder.trim(),
      informatiehouder: informatiehouder.trim(),
      winst: winst.trim(),
      obstakels: obstakels.trim(),
      status,
      prioriteit,
    });
  }

  return (
    <form className={styles.formulier} onSubmit={verwerkSubmit}>
      <h2>{titel}</h2>
      <p className={styles.uitleg}>Pas de velden aan en sla op, of annuleer om terug te gaan.</p>
      {fout ? (
        <p className={styles.fout} role="alert">
          {fout}
        </p>
      ) : null}

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="idee-onderwerp">
          Onderwerp
        </label>
        <input
          className={styles.invoer}
          id="idee-onderwerp"
          type="text"
          value={onderwerp}
          onChange={(event) => setOnderwerp(event.target.value)}
        />
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="idee-toelichting">
          Toelichting
        </label>
        <textarea
          className={styles.tekstvak}
          id="idee-toelichting"
          value={toelichting}
          onChange={(event) => setToelichting(event.target.value)}
        />
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="idee-eigenaar">
          Aangeleverd door
        </label>
        <input
          className={styles.invoer}
          id="idee-eigenaar"
          type="text"
          value={eigenaar}
          onChange={(event) => setEigenaar(event.target.value)}
        />
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="idee-actiehouder">
          Actiehouder
        </label>
        <input
          className={styles.invoer}
          id="idee-actiehouder"
          type="text"
          value={actiehouder}
          onChange={(event) => setActiehouder(event.target.value)}
        />
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="idee-informatiehouder">
          Informatiehouder
        </label>
        <input
          className={styles.invoer}
          id="idee-informatiehouder"
          type="text"
          value={informatiehouder}
          onChange={(event) => setInformatiehouder(event.target.value)}
        />
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="idee-winst">
          Winst
        </label>
        <textarea
          className={styles.tekstvak}
          id="idee-winst"
          value={winst}
          onChange={(event) => setWinst(event.target.value)}
        />
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="idee-obstakels">
          Obstakels
        </label>
        <textarea
          className={styles.tekstvak}
          id="idee-obstakels"
          value={obstakels}
          onChange={(event) => setObstakels(event.target.value)}
        />
      </div>

      <div className={styles.rij}>
        <div className={styles.veld}>
          <label className={styles.label} htmlFor="idee-status">
            Status
          </label>
          <select
            className={styles.keuze}
            id="idee-status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {IDEE_STATUSSEN.map((keuze) => (
              <option key={keuze} value={keuze}>
                {keuze}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.veld}>
          <label className={styles.label} htmlFor="idee-prioriteit">
            Prioriteit
          </label>
          <select
            className={styles.keuze}
            id="idee-prioriteit"
            value={prioriteit}
            onChange={(event) => setPrioriteit(event.target.value)}
          >
            {PRIORITEITEN.map((keuze) => (
              <option key={keuze} value={keuze}>
                {keuze}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.knoppen}>
        <button className={styles.opslaan} type="submit">
          {submitLabel}
        </button>
        <button className={styles.annuleren} type="button" onClick={onAnnuleren}>
          Annuleren
        </button>
      </div>
    </form>
  );
}

export default IdeeFormulier;
