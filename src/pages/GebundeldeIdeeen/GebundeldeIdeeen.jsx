import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatusLabel from "../../components/StatusLabel/StatusLabel";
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
  const [toevoegenId, setToevoegenId] = useState("");
  const [benodigdhedenOpenId, setBenodigdhedenOpenId] = useState("");
  const [notities, setNotities] = useState({});
  const [benodigdheden, setBenodigdheden] = useState("");

  async function laadBundels() {
    const bundelResultaat = await supabase.from("bundels").select("*").order("volgorde");
    const koppelResultaat = await supabase.from("bundel_ideeen").select("*").order("volgorde");
    const notitieResultaat = await supabase.from("bundel_benodigdheden").select("*");

    if (bundelResultaat.error || koppelResultaat.error || notitieResultaat.error) {
      setFout("De gebundelde ideeën konden niet worden opgehaald.");
      setLaden(false);
      return;
    }

    const volgendeNotities = {};
    (notitieResultaat.data ?? []).forEach((notitie) => {
      volgendeNotities[notitie.bundel_id] = notitie;
    });

    setBundels(bundelResultaat.data ?? []);
    setKoppelingen(koppelResultaat.data ?? []);
    setNotities(volgendeNotities);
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

    setToevoegenId("");
    await laadBundels();
  }

  async function benodigdhedenOpslaan(event) {
    event.preventDefault();

    if (!gebruiker) {
      setFout("Log in om de benodigdheden op te slaan.");
      return;
    }

    const bestaande = notities[benodigdhedenOpenId];
    const resultaat = bestaande
      ? await supabase
          .from("bundel_benodigdheden")
          .update({ tekst: benodigdheden })
          .eq("id", bestaande.id)
      : await supabase
          .from("bundel_benodigdheden")
          .insert({ bundel_id: benodigdhedenOpenId, tekst: benodigdheden })
          .select("*")
          .single();

    if (resultaat.error) {
      setFout("De benodigdheden konden niet worden opgeslagen.");
      return;
    }

    setNotities({
      ...notities,
      [benodigdhedenOpenId]: bestaande
        ? { ...bestaande, tekst: benodigdheden }
        : resultaat.data,
    });
    setFout("");
  }

  function benodigdhedenTonen(bundelId) {
    if (benodigdhedenOpenId === bundelId) {
      setBenodigdhedenOpenId("");
      return;
    }

    setBenodigdhedenOpenId(bundelId);
    setBenodigdheden(notities[bundelId]?.tekst ?? "");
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
          <StatusLabel status={idee.status} />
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
                  <div className={styles.kopKnoppen}>
                    <button
                      className={styles.knop}
                      type="button"
                      onClick={() => {
                        setBewerkId(bundel.id);
                        setBewerkTitel(bundel.titel);
                        setToevoegenId("");
                      }}
                    >
                      Titel wijzigen
                    </button>
                    <button
                      className={styles.knop}
                      type="button"
                      onClick={() => setToevoegenId(toevoegenId === bundel.id ? "" : bundel.id)}
                    >
                      Idee toevoegen
                    </button>
                  </div>
                ) : null}
              </div>
            )}

            {toevoegenId === bundel.id ? (
              losseIdeeen.length === 0 ? (
                <p className={styles.leeg}>Geen ideeën om toe te voegen.</p>
              ) : (
                <label className={styles.verplaatsLabel}>
                  Kies een idee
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
              )
            ) : null}

            {vanBundel.length === 0 ? (
              <p className={styles.leeg}>Nog geen ideeën onder deze titel.</p>
            ) : (
              <ul className={styles.lijst}>
                {vanBundel.map((koppeling) => ideeRegel(ideeVan(koppeling.idee_id), koppeling))}
              </ul>
            )}

            <div className={styles.benodigdheden}>
              <button
                className={styles.knop}
                type="button"
                onClick={() => benodigdhedenTonen(bundel.id)}
              >
                Benodigdheden
              </button>
              {benodigdhedenOpenId === bundel.id ? (
                <form className={styles.notitie} onSubmit={benodigdhedenOpslaan}>
                  <label className={styles.label} htmlFor={`benodigdheden-${bundel.id}`}>
                    Benodigdheden
                  </label>
                  <textarea
                    className={styles.tekstvlak}
                    id={`benodigdheden-${bundel.id}`}
                    rows="6"
                    value={benodigdheden}
                    readOnly={!gebruiker}
                    onChange={(event) => setBenodigdheden(event.target.value)}
                  />
                  {gebruiker ? (
                    <button className={styles.opslaan} type="submit">
                      Opslaan
                    </button>
                  ) : (
                    <p className={styles.intro}>Log in om de benodigdheden te wijzigen.</p>
                  )}
                </form>
              ) : null}
            </div>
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
