import { begrensVoortgang } from "../../helpers/voortgang";
import styles from "./VoortgangBalk.module.scss";

function VoortgangBalk({ percentage }) {
  const waarde = begrensVoortgang(percentage);

  return (
    <div className={styles.balk}>
      <div
        className={styles.spoor}
        role="meter"
        aria-label="Voortgang"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={waarde}
      >
        <span className={styles.vulling} style={{ width: `${waarde}%` }} />
      </div>
      <span className={styles.percentage}>{waarde}%</span>
    </div>
  );
}

export default VoortgangBalk;
