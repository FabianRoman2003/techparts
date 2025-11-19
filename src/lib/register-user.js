import { db } from "./firebase";
import { doc, setDoc } from "firebase/firestore";

/**
 * Crea documento de usuario al registrarse
 */
export async function createUserDocument(uid, email, nombre) {
  try {
    await setDoc(doc(db, "usuarios", uid), {
      uid: uid,
      correo: email,
      nombre: nombre,
      telefono: "",
      direccion: "",
      rol: "cliente",   // por defecto
      avatar: ""
    });

    console.log("🔥 Usuario creado en Firestore");
    return true;

  } catch (error) {
    console.error("❌ Error creando documento de usuario:", error);
    return false;
  }
}
