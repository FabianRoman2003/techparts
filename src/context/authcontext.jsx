// src/context/authcontext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("cliente");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (usuario) => {
      if (usuario) {
        setUser(usuario);

        try {
          const ref = doc(db, "usuarios", usuario.uid);
          const snap = await getDoc(ref);

          if (snap.exists()) {
            const data = snap.data();
            setRole(data.rol || "cliente");
          } else {
            setRole("cliente");
          }
        } catch (e) {
          console.error("Error al leer rol:", e);
          setRole("cliente");
        }
      } else {
        setUser(null);
        setRole("cliente");
      }

      setLoading(false);
    });

    return () => unsub();
  }, []);

  // ---- CERRAR SESIÓN ELEGANTE ----
  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setRole("cliente");

      // Redirección elegante con indicador
      window.location.href = "/login?bye=1";

    } catch (error) {
      console.error("Error cerrando sesión:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
