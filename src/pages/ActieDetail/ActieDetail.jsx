import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ActieFormulier from "../../components/ActieFormulier/ActieFormulier";
import StatusLabel from "../../components/StatusLabel/StatusLabel";
import { formatDatum } from "../../helpers/datum";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./ActieDetail.module.scss";

function tekstOfLeeg(waarde) {
  if (!waarde || waarde.trim() === "") {
    return "Niet ingevuld";
  }
  return waarde;
}

function ActieDetail() {
  const { id, actieId } = useParams();
  const { ideeen, acties, actieWijzigen, actieAfronden } = useIdeeen();
  const [bewerken, setBewerken] = useState(false);

  const idee = ideeen.find((item) => item.id === id);
  const actie = acties.find((item) => item.id === actieId && item.ideeId === id);

  if (!idee || !actie) {
    return (
      <section>
        <h1>Actie niet gevonden</h1>
        <p>
          <Link to="/">Terug naar overzicht</Link>
        </p>
      </section>
    );
  }

  function opslaan(waarden) {
    actieWijzigen(actie.id, waarden);
    setBewerken(false);
  }

  return (
    <article>
      <Link className={styles.terug} to={`/ideeen/${idee.id}`}>
        Terug naar idee
      </Link>

      <header className={styles.kop}>
        <div>
          <p className={styles.idee}>
            {idee.actienummer} · {idee.onderwerp}
          </p>
          <h1>{bewerken ? "Actie bewerken" : actie.naam}</h1>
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
        <ActieFormulier
          beginwaarden={actie}
          titel="Gegevens aanpassen"
          submitLabel="Wijzigingen opslaan"
          onOpslaan={opslaan}
          onAnnuleren={() => setBewerken(false)}
        />
      ) : (
        <section className={styles.blok}>
          <h2>Actie</h2>
          <dl className={styles.gegevens}>
            <dt className={styles.term}>Actienaam</dt>
            <dd className={styles.waarde}>{actie.naam}</dd>
            <dt className={styles.term}>Toelichting</dt>
            <dd className={styles.waarde}>{tekstOfLeeg(actie.toelichting)}</dd>
            <dt className={styles.term}>Actiehouder</dt>
            <dd className={styles.waarde}>{actie.actiehouder}</dd>
            <dt className={styles.term}>Deadline</dt>
            <dd>{formatDatum(actie.deadline)}</dd>
            <dt className={styles.term}>Status</dt>
            <dd>
              <StatusLabel status={actie.status} />
            </dd>
            <dt className={styles.term}>Eerstvolgende stap</dt>
            <dd className={styles.waarde}>{tekstOfLeeg(actie.volgendeStap)}</dd>
            <dt className={styles.term}>Opmerkingen</dt>
            <dd className={styles.waarde}>{tekstOfLeeg(actie.opmerkingen)}</dd>
          </dl>
          {actie.status === "Afgerond" ? null : (
            <button className={styles.afronden} type="button" onClick={() => actieAfronden(actie.id)}>
              Markeer als afgerond
            </button>
          )}
        </section>
      )}
    </article>
  );
}

export default ActieDetail;
