// src/pages/miscompras.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/authcontext";
import { db } from "../lib/firebase";
import {
  collection,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";

export default function MisCompras() {
  const { user } = useAuth();
  const [ordenes, setOrdenes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!user) return;

    // 🔥 ESTE ES EL QUERY CORRECTO
    const q = query(
      collection(db, "ordenes"),
      where("usuario_uid", "==", user.uid)
    );

    const unsub = onSnapshot(q, (snap) => {
      const lista = snap.docs
        .map((d) => d.data())
        .sort((a, b) => (b.creado_en?.seconds || 0) - (a.creado_en?.seconds || 0));

      setOrdenes(lista);
      setCargando(false);
    });

    return () => unsub();
  }, [user]);

  if (cargando) return <p className="text-center py-10">Cargando tus pedidos...</p>;

  return (
    <main className="container py-10 text-[#e6ecff] space-y-6">
      <h1 className="text-3xl font-bold text-[#3b82f6]">Mis Compras</h1>

      {ordenes.length === 0 ? (
        <p className="text-[#a7b0c6]">Aún no tienes compras realizadas.</p>
      ) : (
        ordenes.map((o) => (
          <div
            key={o.id}
            className="bg-[#121622] border border-[#1f2536] p-6 rounded-xl soft-shadow"
          >
            <div className="flex justify-between mb-3">
              <p className="font-bold text-xl">
                Pedido #{o.id.replace("orden_", "")}
              </p>
              <p className="text-[#19d3da] font-bold text-xl">
                Bs {o.totalBs}
              </p>
            </div>

            <p className="text-sm text-[#a7b0c6] mb-2">
              Estado:{" "}
              <span className="text-[#3b82f6] font-bold">
                {o.estado}
              </span>
            </p>

            <p className="text-sm mb-4">
              Método de pago:{" "}
              <span className="font-semibold text-[#e6ecff]">
                {o.metodoPago?.toUpperCase?.()}
              </span>
            </p>

            {o.direccion && (
              <p className="text-sm mb-4">
                Envío a:{" "}
                <span className="text-[#e6ecff]">{o.direccion}</span>
              </p>
            )}

            <div className="bg-[#151a2b] rounded-xl p-4 mb-4">
              <p className="font-semibold mb-2">Productos comprados:</p>

              {o.items.map((it, i) => (
                <div
                  key={i}
                  className="flex justify-between border-b border-[#1f2536] py-1 text-sm"
                >
                  <span>{it.qty}× {it.title}</span>
                  <span className="text-[#3b82f6]">Bs {it.priceBs}</span>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </main>
  );
}
