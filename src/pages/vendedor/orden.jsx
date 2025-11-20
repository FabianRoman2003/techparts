// src/pages/vendedor/orden.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../lib/firebase";

const LABEL = {
  pendiente: "Pendiente",
  aceptada: "Aceptada",
  en_camino: "En camino",
  entregada: "Entregada",
};

const NEXT = {
  pendiente: "aceptada",
  aceptada: "en_camino",
  en_camino: "entregada",
  entregada: null,
};

export default function VendedorOrden() {
  const { id } = useParams();
  const [orden, setOrden] = useState(null);
  const [cargando, setCargando] = useState(true);

  async function load() {
    const ref = doc(db, "ordenes", id);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      setOrden({ id, ...snap.data() });
    }
    setCargando(false);
  }

  useEffect(() => {
    load();
  }, []);

  // avanzar estado
  async function avanzar() {
    const siguiente = NEXT[orden.estado];
    if (!siguiente) return;

    await updateDoc(doc(db, "ordenes", id), {
      estado: siguiente,
    });

    setOrden((prev) => ({ ...prev, estado: siguiente }));
  }

  if (cargando) {
    return (
      <p className="text-center text-[#a7b0c6] py-10">Cargando pedido...</p>
    );
  }

  if (!orden) {
    return (
      <p className="text-center text-red-400 py-10">
        ❌ Esta orden no existe.
      </p>
    );
  }

  return (
    <main className="container max-w-3xl py-10 text-[#e6ecff] space-y-8">

      {/* TÍTULO */}
      <h1 className="text-3xl font-bold text-[#19d3da]">
        Orden #{orden.id.replace("orden_", "")}
      </h1>

      {/* ESTADO */}
      <section className="glass soft-shadow p-6 rounded-2xl border border-[#151a2b]">
        <p className="text-lg font-semibold mb-2">Estado del pedido</p>

        <p className="text-xl font-bold text-[#3b82f6]">
          {LABEL[orden.estado]}
        </p>

        {NEXT[orden.estado] ? (
          <button
            onClick={avanzar}
            className="mt-5 bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-lg glow"
          >
            Avanzar a: {LABEL[NEXT[orden.estado]]}
          </button>
        ) : (
          <p className="mt-3 text-green-400 font-semibold">
            ✔ Pedido entregado (Estado final)
          </p>
        )}
      </section>

      {/* CLIENTE */}
      <section className="glass soft-shadow p-6 rounded-2xl border border-[#151a2b]">
        <p className="text-lg font-semibold mb-3">Datos del cliente</p>

        <p className="text-sm">
          <span className="text-[#a7b0c6]">Correo:</span> {orden.email}
        </p>

        {/* dirección | referencia | teléfono */}
        <p className="text-sm mt-2">
          <span className="text-[#a7b0c6]">Dirección:</span>{" "}
          {orden.direccion || "No proporcionada"}
        </p>

        <p className="text-sm mt-1">
          <span className="text-[#a7b0c6]">Referencia:</span>{" "}
          {orden.referencia || "No proporcionada"}
        </p>

        <p className="text-sm mt-1">
          <span className="text-[#a7b0c6]">Teléfono:</span>{" "}
          {orden.telefono || "No registrado"}
        </p>

        <p className="text-sm mt-2">
          <span className="text-[#a7b0c6]">Método de entrega:</span>{" "}
          {orden.entrega === "domicilio"
            ? "Domicilio"
            : "Recojo en tienda"}
        </p>

        <p className="text-sm mt-2">
          <span className="text-[#a7b0c6]">Método de pago:</span>{" "}
          {(orden.metodoPago || orden.pago || "").toUpperCase()}
        </p>
      </section>

      {/* PRODUCTOS */}
      <section className="glass soft-shadow p-6 rounded-2xl border border-[#151a2b]">
        <p className="text-lg font-semibold mb-3">Productos</p>

        <div className="space-y-3">
          {orden.items.map((it, i) => (
            <div
              key={i}
              className="flex justify-between border-b border-[#1f2536] pb-2"
            >
              <div>
                <p className="font-semibold">{it.title}</p>
                <p className="text-xs text-[#a7b0c6]">
                  Cantidad: {it.qty}
                </p>
              </div>

              <p className="font-bold text-[#3b82f6]">
                Bs {it.priceBs}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TOTALES */}
      <section className="glass soft-shadow p-6 rounded-2xl border border-[#151a2b]">
        <p className="text-lg font-semibold mb-3">Resumen de pago</p>

        <p className="text-xl font-bold text-[#19d3da]">
          Total: Bs {orden.totalBs}
        </p>

        <p className="text-sm text-[#a7b0c6]">
          (${orden.totalUsd} USD)
        </p>
      </section>

    </main>
  );
}
