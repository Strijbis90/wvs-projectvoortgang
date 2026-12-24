import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./Layout.module.scss";

function Layout({ children }) {
  const { gebruiker, uitloggen } = useAuth();
  const { fout } = useIdeeen();
  return (
    <div className={styles.scherm}>
      <header className={styles.bovenbalk}>
        <img
          className={styles.logo}
          src="/logo-vechtstromen.svg"
          alt="Waterschap Vechtstromen"
        />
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
          to="/gebundelde-ideeen"
          className={({ isActive }) => (isActive ? styles.actief : styles.link)}
        >
          Gebundelde ideeën
        </NavLink>
        <NavLink
          to="/acties"
          className={({ isActive }) => (isActive ? styles.actief : styles.link)}
        >
          Acties
        </NavLink>
        <NavLink
          to="/ruwe-data"
          className={({ isActive }) => (isActive ? styles.actief : styles.link)}
        >
          Ruwe data
        </NavLink>
        {gebruiker ? (
          <button className={styles.uitloggen} type="button" onClick={() => uitloggen()}>
            Uitloggen
          </button>
        ) : (
          <NavLink
            to="/inloggen"
            className={({ isActive }) =>
              `${isActive ? styles.actief : styles.link} ${styles.account}`
            }
          >
            Inloggen
          </NavLink>
        )}
      </nav>
      {fout ? (
        <p className={styles.fout} role="alert">
          {fout}
        </p>
      ) : null}
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>Werkgroep Organisatieontwikkeling Zuiveren</p>
      </footer>
    </div>
  );
}

export default Layout;
