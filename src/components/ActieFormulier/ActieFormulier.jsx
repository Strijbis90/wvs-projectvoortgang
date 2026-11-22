import { useState } from "react";
import { ACTIE_STATUSSEN } from "../../helpers/keuzes";
import styles from "./ActieFormulier.module.scss";

function ActieFormulier({ beginwaarden, onOpslaan, onAnnuleren, submitLabel, titel }) {
  const [naam, setNaam] = useState(beginwaarden.naam);
  const [toelichting, setToelichting] = useState(beginwaarden.toelichting);
  const [actiehouder, setActiehouder] = useState(beginwaarden.actiehouder);
  const [deadline, setDeadline] = useState(beginwaarden.deadline);
  const [status, setStatus] = useState(beginwaarden.status);
  const [volgendeStap, setVolgendeStap] = useState(beginwaarden.volgendeStap);
  const [opmerkingen, setOpmerkingen] = useState(beginwaarden.opmerkingen);
  const [fout, setFout] = useState("");

  function verwerkSubmit(event) {
    event.preventDefault();

    if (naam.trim() === "" || actiehouder.trim() === "") {
      setFout("Vul een actienaam en een actiehouder in.");
      return;
    }

    onOpslaan({
      naam: naam.trim(),
      toelichting: toelichting.trim(),
      actiehouder: actiehouder.trim(),
      deadline,
      status,
      volgendeStap: volgendeStap.trim(),
      opmerkingen: opmerkingen.trim(),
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
        <label className={styles.label} htmlFor="actie-naam">
          Actienaam
        </label>
        <input
          className={styles.invoer}
          id="actie-naam"
          type="text"
          value={naam}
          onChange={(event) => setNaam(event.target.value)}
        />
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="actie-toelichting">
          Toelichting
        </label>
        <textarea
          className={styles.tekstvak}
          id="actie-toelichting"
          value={toelichting}
          onChange={(event) => setToelichting(event.target.value)}
        />
      </div>

      <div className={styles.rij}>
        <div className={styles.veld}>
          <label className={styles.label} htmlFor="actie-houder">
            Actiehouder
          </label>
          <input
            className={styles.invoer}
            id="actie-houder"
            type="text"
            value={actiehouder}
            onChange={(event) => setActiehouder(event.target.value)}
          />
        </div>
        <div className={styles.veld}>
          <label className={styles.label} htmlFor="actie-deadline">
            Deadline
          </label>
          <input
            className={styles.invoer}
            id="actie-deadline"
            type="date"
            value={deadline}
            onChange={(event) => setDeadline(event.target.value)}
          />
        </div>
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="actie-status">
          Status
        </label>
        <select
          className={styles.keuze}
          id="actie-status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          {ACTIE_STATUSSEN.map((keuze) => (
            <option key={keuze} value={keuze}>
              {keuze}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="actie-stap">
          Eerstvolgende concrete stap
        </label>
        <input
          className={styles.invoer}
          id="actie-stap"
          type="text"
          value={volgendeStap}
          onChange={(event) => setVolgendeStap(event.target.value)}
        />
      </div>

      <div className={styles.veld}>
        <label className={styles.label} htmlFor="actie-opmerkingen">
          Opmerkingen en voortgang
        </label>
        <textarea
          className={styles.tekstvak}
          id="actie-opmerkingen"
          value={opmerkingen}
          onChange={(event) => setOpmerkingen(event.target.value)}
        />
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

export default ActieFormulier;
