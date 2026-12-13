import { useAuth } from "../../context/AuthContext";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./MigratieKnop.module.scss";

function MigratieKnop() {
  const { gebruiker } = useAuth();
  const { migratieBezig, migratieResultaat, lokaleGegevensMigreren } = useIdeeen();

  if (!gebruiker) {
    return null;
  }

  return (
    <section className={styles.blok}>
      <h2>Lokale backup migreren</h2>
      <p className={styles.tekst}>
        Kopieert de 34 ideeën en 18 acties uit deze browser naar Supabase. De lokale backup blijft
        staan. Dit start alleen als je op de knop drukt.
      </p>
      <button
        className={styles.knop}
        type="button"
        onClick={() => lokaleGegevensMigreren()}
        disabled={migratieBezig}
      >
        {migratieBezig ? "Bezig met migreren..." : "Migreer lokale gegevens"}
      </button>
      {migratieResultaat ? (
        <div className={styles.resultaat} role="status">
          <p>{migratieResultaat.melding}</p>
          <p>
            Ideeën: {migratieResultaat.ideeen.ingevoegd} ingevoegd,{" "}
            {migratieResultaat.ideeen.overgeslagen} overgeslagen,{" "}
            {migratieResultaat.ideeen.mislukt} mislukt.
          </p>
          <p>
            Acties: {migratieResultaat.acties.ingevoegd} ingevoegd,{" "}
            {migratieResultaat.acties.overgeslagen} overgeslagen,{" "}
            {migratieResultaat.acties.mislukt} mislukt.
          </p>
          {migratieResultaat.problemen.length > 0 ? (
            <ul className={styles.lijst}>
              {migratieResultaat.problemen.map((regel, index) => (
                <li key={`${index}-${regel}`}>{regel}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

export default MigratieKnop;
