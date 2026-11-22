import styles from "./StatusLabel.module.scss";

function StatusLabel({ status }) {
  let klasse = styles.standaard;

  if (status === "In uitvoering" || status === "Bezig") {
    klasse = styles.bezig;
  }

  if (status === "Afgerond") {
    klasse = styles.afgerond;
  }

  if (status === "Geparkeerd") {
    klasse = styles.geparkeerd;
  }

  return <span className={klasse}>{status}</span>;
}

export default StatusLabel;
