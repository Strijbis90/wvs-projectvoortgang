import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [sessie, setSessie] = useState(null);
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    let actief = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!actief) {
        return;
      }
      setSessie(data.session);
      setLaden(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_gebeurtenis, volgendeSessie) => {
      setSessie(volgendeSessie);
      setLaden(false);
    });

    return () => {
      actief = false;
      data.subscription.unsubscribe();
    };
  }, []);

  async function inloggen(email, wachtwoord) {
    const { data: resultaat, error } = await supabase.auth.signInWithPassword({
      email,
      password: wachtwoord,
    });

    if (error) {
      throw error;
    }

    return resultaat;
  }

  async function uitloggen() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }
  }

  const waarde = {
    sessie,
    gebruiker: sessie ? sessie.user : null,
    laden,
    inloggen,
    uitloggen,
  };

  return <AuthContext.Provider value={waarde}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
