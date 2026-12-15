import { Link } from "react-router-dom";
import FilterBalk from "../../components/FilterBalk/FilterBalk";
import MigratieKnop from "../../components/MigratieKnop/MigratieKnop";
import StatusLabel from "../../components/StatusLabel/StatusLabel";
import VoortgangBalk from "../../components/VoortgangBalk/VoortgangBalk";
import { useFilters } from "../../context/FilterContext";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./IdeeenOverzicht.module.scss";

function IdeeenOverzicht() {
  const { ideeen, ideeBevestigen } = useIdeeen();
  const {
    ideeZoekterm,
    setIdeeZoekterm,
    ideeStatus,
    setIdeeStatus,
    ideePrioriteit,
    setIdeePrioriteit,
  } = useFilters();

  const teBevestigen = ideeen
    .filter((idee) => idee.wachtOpBevestiging)
    .sort((a, b) => a.actienummer.localeCompare(b.actienummer));

  // Zoeken en filters werken samen. Nog niet bevestigde ideeën blijven apart.
  const zichtbaar = ideeen
    .filter((idee) => {
      if (idee.wachtOpBevestiging) {
        return false;
      }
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
              <th scope="col">Voortgang</th>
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
                <td data-label="Voortgang">
                  <VoortgangBalk percentage={idee.voortgang} />
                </td>
                <td data-label="Prioriteit">{idee.prioriteit}</td>
                <td data-label="Aangeleverd door">{idee.eigenaar}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {teBevestigen.length === 0 ? null : (
        <section className={styles.wacht}>
          <h2>Te bevestigen</h2>
          <p className={styles.wachtTekst}>
            Deze ideeën hebben een nieuwe status. Ze staan hier apart tot je ze bevestigt, zodat ze
            niet tussen de ideeën komen die je nog moet behandelen.
          </p>
          <table className={styles.tabel}>
            <thead>
              <tr>
                <th scope="col">Actienummer</th>
                <th scope="col">Onderwerp</th>
                <th scope="col">Nieuwe status</th>
                <th scope="col">Bevestigen</th>
              </tr>
            </thead>
            <tbody>
              {teBevestigen.map((idee) => (
                <tr className={styles.rij} key={idee.id}>
                  <td className={styles.nummer} data-label="Actienummer">
                    {idee.actienummer}
                  </td>
                  <td data-label="Onderwerp">
                    <Link className={styles.rijlink} to={`/ideeen/${idee.id}`}>
                      {idee.onderwerp}
                    </Link>
                  </td>
                  <td data-label="Nieuwe status">
                    <StatusLabel status={idee.status} />
                  </td>
                  <td data-label="Bevestigen">
                    <button
                      className={styles.bevestig}
                      type="button"
                      onClick={() => ideeBevestigen(idee.id)}
                    >
                      Bevestigen
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <MigratieKnop />
    </section>
  );
}

export default IdeeenOverzicht;
