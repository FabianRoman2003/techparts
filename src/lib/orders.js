// src/lib/orders.js
import { db } from "./firebase";
import { collection, doc, setDoc, Timestamp } from "firebase/firestore";

export async function createOrder({
  user,
  cart,
  totalBs,
  entrega,
  pago,
  direccion,
  referencia,
  telefono
}) {
  const id = `orden_${Date.now()}`;

  const ref = doc(collection(db, "ordenes"), id);

  const totalUsd = Math.round(totalBs / 9.9);

  const data = {
    id,
    creado_en: Timestamp.now(),
    email: user.email,
    usuario_uid: user.uid,

    // 🔥 Estado inicial
    estado: "pendiente",

    // 🔥 Datos de entrega y pago
    entrega,
    direccion: direccion || "",
    referencia: referencia || "",   // ← AGREGADO
    telefono: telefono || "",       // ← AGREGADO
    metodoPago: pago,

    // 🔥 Totales
    totalBs,
    totalUsd,

    // 🔥 ASIGNACIÓN DEL VENDEDOR (requerido)
    vendedorId: "vendedor_default",

    // 🔥 Items detallados
    items: cart.map((item) => ({
      id: item.id,
      title: item.title,
      qty: item.qty,
      priceBs: item.priceBs,
      priceUsd: item.priceUsd,
    })),
  };

  await setDoc(ref, data);

  return id;
}
