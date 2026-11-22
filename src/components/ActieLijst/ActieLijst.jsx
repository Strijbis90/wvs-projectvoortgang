import { useState } from "react";
import { Link } from "react-router-dom";
import ActieFormulier from "../ActieFormulier/ActieFormulier";
import StatusLabel from "../StatusLabel/StatusLabel";
import { formatDatum } from "../../helpers/datum";
import { legeActie } from "../../helpers/keuzes";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./ActieLijst.module.scss";

function ActieLijst({ ideeId }) {
  const { acties, actieToevoegen } = useIdeeen();
  const [tonen, setTonen] = useState(false);

  const vanIdee = acties
    .filter((actie) => actie.ideeId === ideeId)
    .sort((a, b) => {
      if (a.deadline === b.deadline) {
        return a.naam.localeCompare(b.naam, "nl");
      }
      if (a.deadline === "") {
        return 1;
      }
      if (b.deadline === "") {
        return -1;
      }
      return a.deadline.localeCompare(b.deadline);
    });

  function opslaan(waarden) {
    actieToevoegen(ideeId, waarden);
    setTonen(false);
  }

  return (
    <section>
      <div className={styles.kop}>
        <div>
          <h2>Onderliggende acties</h2>
          <p className={styles.uitleg}>
            Elke actie hoort bij dit idee en heeft een eigen actiehouder.
          </p>
        </div>
        {tonen ? null : (
          <button className={styles.nieuw} type="button" onClick={() => setTonen(true)}>
            Nieuwe actie
          </button>
        )}
      </div>

      {vanIdee.length === 0 ? <p className={styles.leeg}>Nog geen acties bij dit idee.</p> : null}

      {vanIdee.length > 0 ? (
        <table className={styles.tabel}>
          <thead>
            <tr>
              <th scope="col">Actienaam</th>
              <th scope="col">Actiehouder</th>
              <th scope="col">Deadline</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {vanIdee.map((actie) => (
              <tr className={styles.rij} key={actie.id}>
                <td data-label="Actienaam">
                  <Link className={styles.rijlink} to={`/ideeen/${ideeId}/acties/${actie.id}`}>
                    {actie.naam}
                  </Link>
                </td>
                <td data-label="Actiehouder">{actie.actiehouder}</td>
                <td data-label="Deadline">{formatDatum(actie.deadline)}</td>
                <td data-label="Status">
                  <StatusLabel status={actie.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}

      {tonen ? (
        <ActieFormulier
          beginwaarden={legeActie}
          titel="Nieuwe actie"
          submitLabel="Actie opslaan"
          onOpslaan={opslaan}
          onAnnuleren={() => setTonen(false)}
        />
      ) : null}
    </section>
  );
}

export default ActieLijst;
