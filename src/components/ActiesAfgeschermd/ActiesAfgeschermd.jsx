import { Link } from "react-router-dom";
import styles from "./ActiesAfgeschermd.module.scss";

function ActiesAfgeschermd() {
  return (
    <div className={styles.blok} role="status">
      <div className={styles.balken} aria-hidden="true">
        <span className={styles.balk} />
        <span className={styles.balk} />
        <span className={styles.balk} />
      </div>
      <p className={styles.tekst}>Log in om de acties te bekijken.</p>
      <Link to="/inloggen">Inloggen</Link>
    </div>
  );
}

export default ActiesAfgeschermd;
