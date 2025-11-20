// src/lib/notificaciones.js
import { db } from "./firebase";
import { collection, doc, setDoc, Timestamp } from "firebase/firestore";

export async function enviarNotificacion({
  usuario_uid,
  titulo,
  mensaje,
  orden_id,
  estado,
}) {
  const id = `noti_${Date.now()}`;

  await setDoc(doc(collection(db, "notificaciones"), id), {
    id,
    usuario_uid,
    titulo,
    mensaje,
    orden_id,
    estado,
    leido: false,
    creado_en: Timestamp.now(),
  });

  return id;
}
