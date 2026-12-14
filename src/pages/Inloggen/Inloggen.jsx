import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./Inloggen.module.scss";

function fouttekst(error) {
  if (error.message === "Invalid login credentials") {
    return "Onjuist e-mailadres of wachtwoord.";
  }

  if (error.message.toLowerCase().includes("email not confirmed")) {
    return "Bevestig eerst je e-mailadres via de mail van Supabase.";
  }

  return "Inloggen is niet gelukt. Controleer je gegevens.";
}

function Inloggen() {
  const navigate = useNavigate();
  const { gebruiker, inloggen } = useAuth();
  const [email, setEmail] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");
  const [fout, setFout] = useState("");
  const [bezig, setBezig] = useState(false);

  async function verwerkSubmit(event) {
    event.preventDefault();
    setFout("");

    if (email.trim() === "" || wachtwoord === "") {
      setFout("Vul je e-mailadres en wachtwoord in.");
      return;
    }

    setBezig(true);

    try {
      await inloggen(email.trim(), wachtwoord);
      navigate("/");
    } catch (error) {
      setFout(fouttekst(error));
      setBezig(false);
    }
  }

  if (gebruiker) {
    return (
      <section>
        <h1>Inloggen</h1>
        <p className={styles.intro}>Je bent ingelogd als {gebruiker.email}.</p>
        <p className={styles.terug}>
          <Link to="/">Terug naar het overzicht</Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h1>Inloggen</h1>
      <p className={styles.intro}>Log in om ideeën en acties te kunnen wijzigen.</p>
      <form className={styles.formulier} onSubmit={verwerkSubmit}>
        {fout ? (
          <p className={styles.fout} role="alert">
            {fout}
          </p>
        ) : null}
        <div className={styles.veld}>
          <label className={styles.label} htmlFor="inlog-email">
            E-mailadres
          </label>
          <input
            className={styles.invoer}
            id="inlog-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className={styles.veld}>
          <label className={styles.label} htmlFor="inlog-wachtwoord">
            Wachtwoord
          </label>
          <input
            className={styles.invoer}
            id="inlog-wachtwoord"
            type="password"
            autoComplete="current-password"
            value={wachtwoord}
            onChange={(event) => setWachtwoord(event.target.value)}
          />
        </div>
        <button className={styles.opslaan} type="submit" disabled={bezig}>
          {bezig ? "Bezig met inloggen..." : "Inloggen"}
        </button>
      </form>
    </section>
  );
}

export default Inloggen;
