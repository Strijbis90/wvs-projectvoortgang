import { useEffect, useState } from "react";
import { supabase } from "./supabase";

function SupabaseTest() {
  const [bericht, setBericht] = useState("Verbinding met Supabase controleren...");

  useEffect(() => {
    let geannuleerd = false;

    async function testen() {
      try {
        const { error } = await supabase.from("ideeen").select("id").limit(1);

        if (geannuleerd) {
          return;
        }

        if (error && error.code === "PGRST205") {
          setBericht("Verbinding met Supabase werkt. De tabel public.ideeen bestaat nog niet.");
          return;
        }

        if (error) {
          setBericht(`Verbinding met Supabase mislukt: ${error.message}`);
          return;
        }

        setBericht("Verbinding met Supabase werkt. De testquery is gelukt.");
      } catch (fout) {
        if (!geannuleerd) {
          setBericht(`Verbinding met Supabase mislukt: ${fout.message}`);
        }
      }
    }

    testen();

    return () => {
      geannuleerd = true;
    };
  }, []);

  return (
    <p
      role="status"
      style={{
        margin: 0,
        padding: "0.75rem 1rem",
        background: "#e9e9f5",
        color: "#1a327b",
        fontWeight: 700,
      }}
    >
      {bericht}
    </p>
  );
}

export default SupabaseTest;
