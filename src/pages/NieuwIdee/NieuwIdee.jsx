import { Link, useNavigate } from "react-router-dom";
import IdeeFormulier from "../../components/IdeeFormulier/IdeeFormulier";
import { leegIdee } from "../../helpers/keuzes";
import { useIdeeen } from "../../context/IdeeenContext";
import styles from "./NieuwIdee.module.scss";

function NieuwIdee() {
  const navigate = useNavigate();
  const { ideeToevoegen } = useIdeeen();

  async function opslaan(waarden) {
    const id = await ideeToevoegen(waarden);
    if (id) {
      navigate(`/ideeen/${id}`);
    }
  }

  return (
    <section>
      <Link className={styles.terug} to="/">
        Terug naar overzicht
      </Link>
      <h1>Nieuw idee</h1>
      <p className={styles.intro}>Het actienummer wordt automatisch toegekend.</p>
      <IdeeFormulier
        beginwaarden={leegIdee}
        titel="Gegevens van het idee"
        submitLabel="Idee opslaan"
        onOpslaan={opslaan}
        onAnnuleren={() => navigate("/")}
      />
    </section>
  );
}

export default NieuwIdee;
