import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useIdeeen } from "../../context/IdeeenContext";
import { supabase } from "../../lib/supabase";
import styles from "./GebundeldeIdeeen.module.scss";

function GebundeldeIdeeen() {
  const { gebruiker } = useAuth();
  const { ideeen } = useIdeeen();
  const [bundels, setBundels] = useState([]);
  const [koppelingen, setKoppelingen] = useState([]);
  const [laden, setLaden] = useState(true);
  const [fout, setFout] = useState("");
  const [nieuweTitel, setNieuweTitel] = useState("");
  const [bewerkId, setBewerkId] = useState("");
  const [bewerkTitel, setBewerkTitel] = useState("");
  const [menuId, setMenuId] = useState("");
  const [verplaatsOpen, setVerplaatsOpen] = useState(false);

  async function laadBundels() {
    const bundelResultaat = await supabase.from("bundels").select("*").order("volgorde");
    const koppelResultaat = await supabase.from("bundel_ideeen").select("*").order("volgorde");

    if (bundelResultaat.error || koppelResultaat.error) {
      setFout("De gebundelde ideeën konden niet worden opgehaald.");
      setLaden(false);
      return;
    }

    setBundels(bundelResultaat.data ?? []);
    setKoppelingen(koppelResultaat.data ?? []);
    setFout("");
    setLaden(false);
  }

  useEffect(() => {
    laadBundels();
  }, []);

  useEffect(() => {
    function sluitMenu(event) {
      if (!event.target.closest("[data-ideemenu]")) {
        setMenuId("");
        setVerplaatsOpen(false);
      }
    }

    document.addEventListener("click", sluitMenu);
    return () => document.removeEventListener("click", sluitMenu);
  }, []);

  function ideeVan(ideeId) {
    return ideeen.find((idee) => idee.id === ideeId);
  }

  const gekoppeldeIds = new Set(koppelingen.map((koppeling) => koppeling.idee_id));
  const losseIdeeen = ideeen
    .filter((idee) => !gekoppeldeIds.has(idee.id))
    .sort((a, b) => a.actienummer.localeCompare(b.actienummer));

  async function titelAanmaken(event) {
    event.preventDefault();

    if (!gebruiker) {
      setFout("Log in om een titel aan te maken.");
      return;
    }

    const titel = nieuweTitel.trim();

    if (titel === "") {
      setFout("Vul een titel in.");
      return;
    }

    const hoogste = bundels.reduce((max, bundel) => Math.max(max, bundel.volgorde), 0);
    const { error } = await supabase.from("bundels").insert({ titel, volgorde: hoogste + 1 });

    if (error) {
      setFout("De titel kon niet worden aangemaakt.");
      return;
    }

    setNieuweTitel("");
    await laadBundels();
  }

  async function titelOpslaan(event) {
    event.preventDefault();

    if (!gebruiker) {
      setFout("Log in om een titel te wijzigen.");
      return;
    }

    const titel = bewerkTitel.trim();

    if (titel === "") {
      setFout("Vul een titel in.");
      return;
    }

    const { error } = await supabase.from("bundels").update({ titel }).eq("id", bewerkId);

    if (error) {
      setFout("De titel kon niet worden opgeslagen.");
      return;
    }

    setBewerkId("");
    await laadBundels();
  }

  async function ideeToevoegen(bundelId, ideeId) {
    if (!gebruiker) {
      setFout("Log in om een idee toe te voegen.");
      return;
    }

    const inBundel = koppelingen.filter((koppeling) => koppeling.bundel_id === bundelId);
    const hoogste = inBundel.reduce((max, koppeling) => Math.max(max, koppeling.volgorde), 0);
    const { error } = await supabase.from("bundel_ideeen").insert({
      bundel_id: bundelId,
      idee_id: ideeId,
      volgorde: hoogste + 1,
    });

    if (error) {
      setFout("Het idee kon niet worden toegevoegd.");
      return;
    }

    await laadBundels();
  }

  async function ideeVerplaatsen(koppelingId, bundelId) {
    if (!gebruiker || bundelId === "") {
      return;
    }

    const { error } = await supabase
      .from("bundel_ideeen")
      .update({ bundel_id: bundelId })
      .eq("id", koppelingId);

    if (error) {
      setFout("Het idee kon niet worden verplaatst.");
      return;
    }

    setMenuId("");
    setVerplaatsOpen(false);
    await laadBundels();
  }

  async function ideeLosmaken(koppelingId) {
    if (!gebruiker) {
      setFout("Log in om een idee uit een titel te halen.");
      return;
    }

    const { error } = await supabase.from("bundel_ideeen").delete().eq("id", koppelingId);

    if (error) {
      setFout("Het idee kon niet uit de titel worden gehaald.");
      return;
    }

    setMenuId("");
    setVerplaatsOpen(false);
    await laadBundels();
  }

  function ideeRegel(idee, koppeling) {
    if (!idee) {
      return null;
    }

    return (
      <li className={styles.idee} key={idee.id}>
        <div className={styles.regel}>
          <span className={styles.nummer}>{idee.actienummer}</span>
          <Link className={styles.naam} to={`/ideeen/${idee.id}`}>
            {idee.onderwerp}
          </Link>
          <span className={styles.prio}>{idee.prioriteit}</span>
          {gebruiker && koppeling ? (
            <span className={styles.menuHouder} data-ideemenu="">
              <button
                className={styles.punten}
                type="button"
                aria-label="Opties"
                aria-expanded={menuId === koppeling.id}
                onClick={() => {
                  setMenuId(menuId === koppeling.id ? "" : koppeling.id);
                  setVerplaatsOpen(false);
                }}
              >
                ⋮
              </button>
              {menuId === koppeling.id ? (
                <span className={styles.menu}>
                  <button
                    className={styles.menuKnop}
                    type="button"
                    onClick={() => setVerplaatsOpen(true)}
                  >
                    Verplaats naar
                  </button>
                  {verplaatsOpen
                    ? bundels
                        .filter((bundel) => bundel.id !== koppeling.bundel_id)
                        .map((bundel) => (
                          <button
                            className={styles.menuKnop}
                            type="button"
                            key={bundel.id}
                            onClick={() => ideeVerplaatsen(koppeling.id, bundel.id)}
                          >
                            {bundel.titel}
                          </button>
                        ))
                    : null}
                  <button
                    className={styles.menuKnop}
                    type="button"
                    onClick={() => ideeLosmaken(koppeling.id)}
                  >
                    Verwijder
                  </button>
                </span>
              ) : null}
            </span>
          ) : null}
        </div>
      </li>
    );
  }

  if (laden) {
    return (
      <section>
        <h1>Gebundelde ideeën</h1>
        <p>Gebundelde ideeën laden...</p>
      </section>
    );
  }

  return (
    <section>
      <h1>Gebundelde ideeën</h1>
      <p className={styles.intro}>
        Ideeën die elkaar overlappen, staan hier onder één titel. Klik op de naam voor de details.
      </p>
      {fout ? (
        <p className={styles.fout} role="alert">
          {fout}
        </p>
      ) : null}
      {!gebruiker ? (
        <p className={styles.intro}>Log in om titels aan te passen of ideeën te verplaatsen.</p>
      ) : (
        <form className={styles.nieuw} onSubmit={titelAanmaken}>
          <label className={styles.label} htmlFor="nieuwe-bundeltitel">
            Nieuwe titel
          </label>
          <input
            className={styles.invoer}
            id="nieuwe-bundeltitel"
            type="text"
            value={nieuweTitel}
            onChange={(event) => setNieuweTitel(event.target.value)}
          />
          <button className={styles.opslaan} type="submit">
            Titel aanmaken
          </button>
        </form>
      )}

      {bundels.map((bundel) => {
        const vanBundel = koppelingen
          .filter((koppeling) => koppeling.bundel_id === bundel.id)
          .sort((a, b) => a.volgorde - b.volgorde);

        return (
          <section className={styles.bundel} key={bundel.id}>
            {bewerkId === bundel.id ? (
              <form className={styles.nieuw} onSubmit={titelOpslaan}>
                <label className={styles.label} htmlFor={`titel-${bundel.id}`}>
                  Titel
                </label>
                <input
                  className={styles.invoer}
                  id={`titel-${bundel.id}`}
                  type="text"
                  value={bewerkTitel}
                  onChange={(event) => setBewerkTitel(event.target.value)}
                />
                <button className={styles.opslaan} type="submit">
                  Titel opslaan
                </button>
                <button className={styles.knop} type="button" onClick={() => setBewerkId("")}>
                  Annuleren
                </button>
              </form>
            ) : (
              <div className={styles.kop}>
                <h2>{bundel.titel}</h2>
                {gebruiker ? (
                  <button
                    className={styles.knop}
                    type="button"
                    onClick={() => {
                      setBewerkId(bundel.id);
                      setBewerkTitel(bundel.titel);
                    }}
                  >
                    Titel wijzigen
                  </button>
                ) : null}
              </div>
            )}

            {vanBundel.length === 0 ? (
              <p className={styles.leeg}>Nog geen ideeën onder deze titel.</p>
            ) : (
              <ul className={styles.lijst}>
                {vanBundel.map((koppeling) => ideeRegel(ideeVan(koppeling.idee_id), koppeling))}
              </ul>
            )}

            {gebruiker && losseIdeeen.length > 0 ? (
              <label className={styles.verplaatsLabel}>
                Idee toevoegen
                <select
                  className={styles.keuze}
                  value=""
                  onChange={(event) => ideeToevoegen(bundel.id, event.target.value)}
                >
                  <option value="">Kies een idee</option>
                  {losseIdeeen.map((idee) => (
                    <option key={idee.id} value={idee.id}>
                      {idee.actienummer} – {idee.onderwerp}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </section>
        );
      })}

      <section className={styles.bundel}>
        <h2>Nog niet gebundeld</h2>
        {losseIdeeen.length === 0 ? (
          <p className={styles.leeg}>Alle ideeën staan onder een titel.</p>
        ) : (
          <ul className={styles.lijst}>
            {losseIdeeen.map((idee) => ideeRegel(idee, null))}
          </ul>
        )}
      </section>
    </section>
  );
}

export default GebundeldeIdeeen;
