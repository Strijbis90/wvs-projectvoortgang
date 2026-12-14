import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ActieFormulier from "../../components/ActieFormulier/ActieFormulier";
import ActiesAfgeschermd from "../../components/ActiesAfgeschermd/ActiesAfgeschermd";
import StatusLabel from "../../components/StatusLabel/StatusLabel";
import { formatDatum } from "../../helpers/datum";
import { legeActie } from "../../helpers/keuzes";
import { useAuth } from "../../context/AuthContext";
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
  const navigate = useNavigate();
  const { gebruiker, laden } = useAuth();
  const { ideeen, acties, actiesLaden, actieWijzigen, actieAfronden, actieToevoegen, actieVerwijderen } =
    useIdeeen();
  const [bewerken, setBewerken] = useState(false);
  const [nieuweActie, setNieuweActie] = useState(false);
  const [bevestigVerwijderen, setBevestigVerwijderen] = useState(false);
  const [verwijderd, setVerwijderd] = useState(false);

  const idee = ideeen.find((item) => item.id === id);
  const actie = acties.find((item) => item.id === actieId && item.ideeId === id);

  if (verwijderd) {
    return null;
  }

  if (laden || (gebruiker && actiesLaden)) {
    return (
      <section>
        <h1>Actie</h1>
        <p>Acties laden...</p>
      </section>
    );
  }

  if (!gebruiker) {
    return (
      <section>
        <h1>Actie</h1>
        {idee ? (
          <p className={styles.idee}>
            {idee.actienummer} · {idee.onderwerp}
          </p>
        ) : null}
        <ActiesAfgeschermd />
        <p>
          <Link className={styles.terug} to={idee ? `/ideeen/${idee.id}` : "/"}>
            {idee ? "Terug naar idee" : "Terug naar overzicht"}
          </Link>
        </p>
      </section>
    );
  }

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
        {bewerken || nieuweActie ? null : (
          <button
            className={styles.bewerk}
            type="button"
            onClick={() => {
              setNieuweActie(false);
              setBewerken(true);
            }}
          >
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
          <div className={styles.knoppen}>
            {actie.status === "Afgerond" ? null : (
              <button className={styles.afronden} type="button" onClick={() => actieAfronden(actie.id)}>
                Markeer als afgerond
              </button>
            )}
            {actie.status === "Afgerond" && !nieuweActie ? (
              <button className={styles.vervolg} type="button" onClick={() => setNieuweActie(true)}>
                Nieuwe actie
              </button>
            ) : null}
          </div>
        </section>
      )}

      {bewerken ? null : (
        <div className={styles.verwijderBlok}>
          {bevestigVerwijderen ? (
            <>
              <p>Deze actie wordt verwijderd.</p>
              <div className={styles.verwijderKnoppen}>
                <button
                  className={styles.verwijder}
                  type="button"
                  onClick={() => {
                    setVerwijderd(true);
                    actieVerwijderen(actie.id);
                    navigate(`/ideeen/${idee.id}`);
                  }}
                >
                  Verwijder actie
                </button>
                <button
                  className={styles.annuleerVerwijder}
                  type="button"
                  onClick={() => setBevestigVerwijderen(false)}
                >
                  Annuleren
                </button>
              </div>
            </>
          ) : (
            <button
              className={styles.verwijder}
              type="button"
              onClick={() => setBevestigVerwijderen(true)}
            >
              Verwijder actie
            </button>
          )}
        </div>
      )}

      {nieuweActie && !bewerken ? (
        <ActieFormulier
          beginwaarden={legeActie}
          titel="Nieuwe actie"
          submitLabel="Actie opslaan"
          onOpslaan={async (waarden) => {
            const nieuweId = await actieToevoegen(idee.id, waarden);
            if (nieuweId) {
              navigate(`/ideeen/${idee.id}/acties/${nieuweId}`);
            }
          }}
          onAnnuleren={() => setNieuweActie(false)}
        />
      ) : null}
    </article>
  );
}

export default ActieDetail;
