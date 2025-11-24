import { db } from "./firebase";
import {
  collection,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  increment,
  Timestamp,
} from "firebase/firestore";

export async function createOrder({
  user,
  cart,
  totalBs,
  entrega,
  pago,
  direccion,
  referencia,
  telefono,
}) {
  const id = `orden_${Date.now()}`;
  const ref = doc(collection(db, "ordenes"), id);

  const totalUsd = Math.round(totalBs / 9.9);

  // =======================================
  // 🔥 1) VALIDAR STOCK SIN THROW
  // =======================================
  for (const item of cart) {
    const refProd = doc(db, "productos", item.id);
    const snapProd = await getDoc(refProd);

    if (!snapProd.exists()) {
      return {
        error: `El producto "${item.title}" ya no existe.`,
      };
    }

    const p = snapProd.data();

    if ((p.stock || 0) < item.qty) {
      return {
        error: `No hay suficiente stock para "${item.title}". Solo quedan ${p.stock} unidades.`,
      };
    }
  }

  // =======================================
  // 🔥 2) DESCONTAR STOCK REAL
  // =======================================
  for (const item of cart) {
    const refProd = doc(db, "productos", item.id);

    await updateDoc(refProd, {
      stock: increment(-item.qty),
    });
  }

  // =======================================
  // 🔥 3) CREAR ORDEN
  // =======================================
  const data = {
    id,
    creado_en: Timestamp.now(),
    email: user.email,
    usuario_uid: user.uid,

    estado: "pendiente",

    entrega,
    direccion: direccion || "",
    referencia: referencia || "",
    telefono: telefono || "",
    metodoPago: pago,

    totalBs,
    totalUsd,

    vendedorId: "vendedor_default",

    items: cart.map((item) => ({
      id: item.id,
      title: item.title,
      qty: item.qty,
      priceBs: item.priceBs,
      priceUsd: item.priceUsd,
    })),
  };

  await setDoc(ref, data);

  return { id };
}
