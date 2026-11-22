import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ActieLijst from "../../components/ActieLijst/ActieLijst";
import IdeeFormulier from "../../components/IdeeFormulier/IdeeFormulier";
import StatusLabel from "../../components/StatusLabel/StatusLabel";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./IdeeDetail.module.scss";

function tekstOfLeeg(waarde) {
  if (!waarde || waarde.trim() === "") {
    return "Niet ingevuld";
  }
  return waarde;
}

function IdeeDetail() {
  const { id } = useParams();
  const { ideeen, ideeWijzigen } = useIdeeen();
  const [bewerken, setBewerken] = useState(false);
  const idee = ideeen.find((item) => item.id === id);

  if (!idee) {
    return (
      <section>
        <h1>Idee niet gevonden</h1>
        <p>
          <Link to="/">Terug naar overzicht</Link>
        </p>
      </section>
    );
  }

  function opslaan(waarden) {
    ideeWijzigen(idee.id, waarden);
    setBewerken(false);
  }

  return (
    <article>
      <Link className={styles.terug} to="/">
        Terug naar overzicht
      </Link>

      <header className={styles.kop}>
        <div>
          <p className={styles.nummer}>{idee.actienummer}</p>
          <h1>{bewerken ? "Idee bewerken" : idee.onderwerp}</h1>
        </div>
        {bewerken ? null : (
          <button className={styles.bewerk} type="button" onClick={() => setBewerken(true)}>
            <svg className={styles.icoon} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
            </svg>
            Bewerken
          </button>
        )}
      </header>

      {bewerken ? (
        <IdeeFormulier
          beginwaarden={idee}
          titel="Gegevens aanpassen"
          submitLabel="Wijzigingen opslaan"
          onOpslaan={opslaan}
          onAnnuleren={() => setBewerken(false)}
        />
      ) : (
        <>
          <section className={styles.blok}>
            <h2>Algemene informatie</h2>
            <dl className={styles.gegevens}>
              <dt className={styles.term}>Onderwerp</dt>
              <dd className={styles.waarde}>{idee.onderwerp}</dd>
              <dt className={styles.term}>Toelichting</dt>
              <dd className={styles.waarde}>{tekstOfLeeg(idee.toelichting)}</dd>
              <dt className={styles.term}>Eigenaar</dt>
              <dd className={styles.waarde}>{idee.eigenaar}</dd>
            </dl>
          </section>

          <section className={styles.blok}>
            <h2>Inhoud</h2>
            <dl className={styles.gegevens}>
              <dt className={styles.term}>Winst</dt>
              <dd className={styles.waarde}>{tekstOfLeeg(idee.winst)}</dd>
              <dt className={styles.term}>Obstakels</dt>
              <dd className={styles.waarde}>{tekstOfLeeg(idee.obstakels)}</dd>
            </dl>
          </section>

          <section className={styles.blok}>
            <h2>Voortgang</h2>
            <dl className={styles.gegevens}>
              <dt className={styles.term}>Status</dt>
              <dd>
                <StatusLabel status={idee.status} />
              </dd>
              <dt className={styles.term}>Prioriteit</dt>
              <dd>{idee.prioriteit}</dd>
              <dt className={styles.term}>Planning</dt>
              <dd className={styles.waarde}>{tekstOfLeeg(idee.planning)}</dd>
            </dl>
          </section>
        </>
      )}

      <ActieLijst ideeId={idee.id} />
    </article>
  );
}

export default IdeeDetail;
