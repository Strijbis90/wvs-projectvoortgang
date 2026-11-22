import { IDEE_STATUSSEN, PRIORITEITEN } from "../../helpers/keuzes";
import styles from "./FilterBalk.module.scss";

function FilterBalk({ zoekterm, status, prioriteit, onZoekterm, onStatus, onPrioriteit }) {
  return (
    <div className={styles.balk}>
      <div className={styles.veld}>
        <label className={styles.label} htmlFor="zoek-onderwerp">
          Zoeken op onderwerp
        </label>
        <input
          className={styles.invoer}
          id="zoek-onderwerp"
          type="search"
          value={zoekterm}
          onChange={(event) => onZoekterm(event.target.value)}
        />
      </div>
      <div className={styles.veld}>
        <label className={styles.label} htmlFor="filter-status">
          Status
        </label>
        <select
          className={styles.keuze}
          id="filter-status"
          value={status}
          onChange={(event) => onStatus(event.target.value)}
        >
          <option value="Alle">Alle</option>
          {IDEE_STATUSSEN.map((keuze) => (
            <option key={keuze} value={keuze}>
              {keuze}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.veld}>
        <label className={styles.label} htmlFor="filter-prioriteit">
          Prioriteit
        </label>
        <select
          className={styles.keuze}
          id="filter-prioriteit"
          value={prioriteit}
          onChange={(event) => onPrioriteit(event.target.value)}
        >
          <option value="Alle">Alle</option>
          {PRIORITEITEN.map((keuze) => (
            <option key={keuze} value={keuze}>
              {keuze}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterBalk;
