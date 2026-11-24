import { ACTIE_STATUSSEN } from "../../helpers/keuzes";
import styles from "./ActieFilterBalk.module.scss";

function ActieFilterBalk({
  zoekterm,
  status,
  actiehouder,
  actiehouders,
  onZoekterm,
  onStatus,
  onActiehouder,
}) {
  return (
    <div className={styles.balk}>
      <div className={styles.veld}>
        <label className={styles.label} htmlFor="zoek-actienaam">
          Zoeken op actienaam
        </label>
        <input
          className={styles.invoer}
          id="zoek-actienaam"
          type="search"
          value={zoekterm}
          onChange={(event) => onZoekterm(event.target.value)}
        />
      </div>
      <div className={styles.veld}>
        <label className={styles.label} htmlFor="filter-actie-status">
          Status
        </label>
        <select
          className={styles.keuze}
          id="filter-actie-status"
          value={status}
          onChange={(event) => onStatus(event.target.value)}
        >
          <option value="Alle">Alle</option>
          {ACTIE_STATUSSEN.map((keuze) => (
            <option key={keuze} value={keuze}>
              {keuze}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.veld}>
        <label className={styles.label} htmlFor="filter-actiehouder">
          Actiehouder
        </label>
        <select
          className={styles.keuze}
          id="filter-actiehouder"
          value={actiehouder}
          onChange={(event) => onActiehouder(event.target.value)}
        >
          <option value="Alle">Alle</option>
          {actiehouders.map((naam) => (
            <option key={naam} value={naam}>
              {naam}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default ActieFilterBalk;
