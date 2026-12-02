import { Link } from "react-router-dom";
import ActieFilterBalk from "../../components/ActieFilterBalk/ActieFilterBalk";
import StatusLabel from "../../components/StatusLabel/StatusLabel";
import { formatDatum } from "../../helpers/datum";
import { useFilters } from "../../context/FilterContext";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./ActiesOverzicht.module.scss";

function ActiesOverzicht() {
  const { ideeen, acties } = useIdeeen();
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

  // Zoeken en filters werken samen
  const zichtbaar = acties
    .filter((actie) => {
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
    </section>
  );
}

export default ActiesOverzicht;
