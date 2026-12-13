import { Link } from "react-router-dom";
import ActieFilterBalk from "../../components/ActieFilterBalk/ActieFilterBalk";
import ActiesAfgeschermd from "../../components/ActiesAfgeschermd/ActiesAfgeschermd";
import StatusLabel from "../../components/StatusLabel/StatusLabel";
import { formatDatum } from "../../helpers/datum";
import { useAuth } from "../../context/AuthContext";
import { useFilters } from "../../context/FilterContext";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./ActiesOverzicht.module.scss";

function ActiesOverzicht() {
  const { gebruiker, laden } = useAuth();
  const { ideeen, acties, actiesLaden, actieBevestigen } = useIdeeen();
  const {
    actieZoekterm,
    setActieZoekterm,
    actieStatus,
    setActieStatus,
    actieActiehouder,
    setActieActiehouder,
  } = useFilters();

  const actiehouders = [];
  acties.forEach((actie) => {
    if (actie.actiehouder && !actiehouders.includes(actie.actiehouder)) {
      actiehouders.push(actie.actiehouder);
    }
  });
  actiehouders.sort((a, b) => a.localeCompare(b, "nl"));

  const teBevestigen = acties
    .filter((actie) => actie.wachtOpBevestiging)
    .sort((a, b) => a.naam.localeCompare(b.naam, "nl"));

  // Zoeken en filters werken samen. Nog niet bevestigde acties blijven apart.
  const zichtbaar = acties
    .filter((actie) => {
      if (actie.wachtOpBevestiging) {
        return false;
      }
      const pastZoek = actie.naam.toLowerCase().includes(actieZoekterm.trim().toLowerCase());
      const pastStatus = actieStatus === "Alle" || actie.status === actieStatus;
      const pastHouder = actieActiehouder === "Alle" || actie.actiehouder === actieActiehouder;
      return pastZoek && pastStatus && pastHouder;
    })
    .sort((a, b) => {
      const ideeA = ideeen.find((idee) => idee.id === a.ideeId);
      const ideeB = ideeen.find((idee) => idee.id === b.ideeId);
      const nummerA = ideeA ? ideeA.actienummer : "";
      const nummerB = ideeB ? ideeB.actienummer : "";
      if (nummerA !== nummerB) {
        return nummerA.localeCompare(nummerB);
      }
      return a.naam.localeCompare(b.naam, "nl");
    });

  if (laden || (gebruiker && actiesLaden)) {
    return (
      <section>
        <h1>Acties</h1>
        <p className={styles.leeg}>Acties laden...</p>
      </section>
    );
  }

  if (!gebruiker) {
    return (
      <section>
        <h1>Acties</h1>
        <p className={styles.intro}>Alle onderliggende acties. Open een regel voor de details.</p>
        <ActiesAfgeschermd />
      </section>
    );
  }

  return (
    <section>
      <h1>Acties</h1>
      <p className={styles.intro}>Alle onderliggende acties. Open een regel voor de details.</p>

      <ActieFilterBalk
        zoekterm={actieZoekterm}
        status={actieStatus}
        actiehouder={actieActiehouder}
        actiehouders={actiehouders}
        onZoekterm={setActieZoekterm}
        onStatus={setActieStatus}
        onActiehouder={setActieActiehouder}
      />

      {zichtbaar.length === 0 ? (
        <p className={styles.leeg}>Geen acties gevonden met deze zoekterm of filters.</p>
      ) : (
        <table className={styles.tabel}>
          <thead>
            <tr>
              <th scope="col">Actienaam</th>
              <th scope="col">Idee</th>
              <th scope="col">Actiehouder</th>
              <th scope="col">Deadline</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {zichtbaar.map((actie) => {
              const idee = ideeen.find((item) => item.id === actie.ideeId);
              const ideeTekst = idee ? `${idee.actienummer} ${idee.onderwerp}` : "Onbekend idee";

              return (
                <tr className={styles.rij} key={actie.id}>
                  <td data-label="Actienaam">
                    <Link className={styles.rijlink} to={`/ideeen/${actie.ideeId}/acties/${actie.id}`}>
                      {actie.naam}
                    </Link>
                  </td>
                  <td data-label="Idee">{ideeTekst}</td>
                  <td data-label="Actiehouder">{actie.actiehouder}</td>
                  <td data-label="Deadline">{formatDatum(actie.deadline)}</td>
                  <td data-label="Status">
                    <StatusLabel status={actie.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      {teBevestigen.length === 0 ? null : (
        <section className={styles.wacht}>
          <h2>Te bevestigen</h2>
          <p className={styles.wachtTekst}>
            Deze acties hebben een nieuwe status. Ze staan hier apart tot je ze bevestigt, zodat ze
            niet tussen de acties komen die je nog moet behandelen.
          </p>
          <table className={styles.tabel}>
            <thead>
              <tr>
                <th scope="col">Actienaam</th>
                <th scope="col">Idee</th>
                <th scope="col">Nieuwe status</th>
                <th scope="col">Bevestigen</th>
              </tr>
            </thead>
            <tbody>
              {teBevestigen.map((actie) => {
                const idee = ideeen.find((item) => item.id === actie.ideeId);
                const ideeTekst = idee ? `${idee.actienummer} ${idee.onderwerp}` : "Onbekend idee";

                return (
                  <tr className={styles.rij} key={actie.id}>
                    <td data-label="Actienaam">
                      <Link className={styles.rijlink} to={`/ideeen/${actie.ideeId}/acties/${actie.id}`}>
                        {actie.naam}
                      </Link>
                    </td>
                    <td data-label="Idee">{ideeTekst}</td>
                    <td data-label="Nieuwe status">
                      <StatusLabel status={actie.status} />
                    </td>
                    <td data-label="Bevestigen">
                      <button
                        className={styles.bevestig}
                        type="button"
                        onClick={() => actieBevestigen(actie.id)}
                      >
                        Bevestigen
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}
    </section>
  );
}

export default ActiesOverzicht;
