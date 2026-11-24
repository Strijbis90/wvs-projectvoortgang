import { NavLink } from "react-router-dom";
import styles from "./Layout.module.scss";

function Layout({ children }) {
  return (
    <div className={styles.scherm}>
      <header className={styles.bovenbalk}>
        <p className={styles.organisatie}>Waterschap Vechtstromen</p>
        <p className={styles.titel}>Organisatieontwikkeling Zuiveren</p>
      </header>
      <nav className={styles.nav} aria-label="Hoofdmenu">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? styles.actief : styles.link)}
        >
          Ideeën
        </NavLink>
        <NavLink
          to="/acties"
          className={({ isActive }) => (isActive ? styles.actief : styles.link)}
        >
          Acties
        </NavLink>
      </nav>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>Werkgroep Organisatieontwikkeling Zuiveren</p>
      </footer>
    </div>
  );
}

export default Layout;
