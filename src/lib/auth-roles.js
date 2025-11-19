import { db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";

export async function getUserRole(uid) {
  try {
    const ref = doc(db, "usuarios", uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      console.warn("No existe documento de usuario en Firestore");
      return "cliente";
    }

    const data = snap.data();
    console.log("🔥 Documento del usuario:", data);

    return data.rol || "cliente"; // campo EXACTO
  } catch (e) {
    console.error("Error leyendo rol:", e);
    return "cliente";
  }
}
