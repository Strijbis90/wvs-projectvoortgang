import { Link } from "react-router-dom";
import FilterBalk from "../../components/FilterBalk/FilterBalk";
import StatusLabel from "../../components/StatusLabel/StatusLabel";
import { useFilters } from "../../context/FilterContext";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./IdeeenOverzicht.module.scss";

function IdeeenOverzicht() {
  const { ideeen } = useIdeeen();
  const {
    ideeZoekterm,
    setIdeeZoekterm,
    ideeStatus,
    setIdeeStatus,
    ideePrioriteit,
    setIdeePrioriteit,
  } = useFilters();

  // Zoeken en filters werken samen
  const zichtbaar = ideeen
    .filter((idee) => {
      const pastZoek = idee.onderwerp.toLowerCase().includes(ideeZoekterm.trim().toLowerCase());
      const pastStatus = ideeStatus === "Alle" || idee.status === ideeStatus;
      const pastPrioriteit = ideePrioriteit === "Alle" || idee.prioriteit === ideePrioriteit;
      return pastZoek && pastStatus && pastPrioriteit;
    })
    .sort((a, b) => a.actienummer.localeCompare(b.actienummer));

  return (
    <section>
      <div className={styles.boven}>
        <div>
          <h1>Ideeën</h1>
          <p className={styles.intro}>
            Overzicht van ideeën en verbeterpunten. Open een regel voor de details.
          </p>
        </div>
        <Link className={styles.nieuw} to="/nieuw">
          Nieuw idee
        </Link>
      </div>

      <FilterBalk
        zoekterm={ideeZoekterm}
        status={ideeStatus}
        prioriteit={ideePrioriteit}
        onZoekterm={setIdeeZoekterm}
        onStatus={setIdeeStatus}
        onPrioriteit={setIdeePrioriteit}
      />

      {zichtbaar.length === 0 ? (
        <p className={styles.leeg}>Geen ideeën gevonden met deze zoekterm of filters.</p>
      ) : (
        <table className={styles.tabel}>
          <thead>
            <tr>
              <th scope="col">Actienummer</th>
              <th scope="col">Onderwerp</th>
              <th scope="col">Status</th>
              <th scope="col">Prioriteit</th>
              <th scope="col">Aangeleverd door</th>
            </tr>
          </thead>
          <tbody>
            {zichtbaar.map((idee) => (
              <tr className={styles.rij} key={idee.id}>
                <td className={styles.nummer} data-label="Actienummer">
                  {idee.actienummer}
                </td>
                <td data-label="Onderwerp">
                  <Link className={styles.rijlink} to={`/ideeen/${idee.id}`}>
                    {idee.onderwerp}
                  </Link>
                </td>
                <td data-label="Status">
                  <StatusLabel status={idee.status} />
                </td>
                <td data-label="Prioriteit">{idee.prioriteit}</td>
                <td data-label="Aangeleverd door">{idee.eigenaar}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default IdeeenOverzicht;
