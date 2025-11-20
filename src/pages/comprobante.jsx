// src/pages/comprobante.jsx
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function Comprobante() {
  const { id } = useParams(); // ID de la orden
  const [orden, setOrden] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const ref = doc(db, "ordenes", id);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setOrden(snap.data());
        }
      } catch (err) {
        console.error("❌ Error cargando comprobante:", err);
      } finally {
        setCargando(false);
      }
    }
    load();
  }, [id]);

  if (cargando) {
    return (
      <main className="container py-10 text-center text-[#a7b0c6]">
        Cargando comprobante...
      </main>
    );
  }

  if (!orden) {
    return (
      <main className="container py-10 text-center text-red-400">
        No se encontró esta orden.
      </main>
    );
  }

  const fecha = new Date(orden.creado_en.seconds * 1000).toLocaleString();

  return (
    <main className="container max-w-3xl py-10 text-[#e6ecff] space-y-8">

      <div className="bg-[#121622] p-6 rounded-2xl border border-[#1f2536] soft-shadow">

        {/* ENCABEZADO */}
        <header className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-[#3b82f6]">
              Comprobante de Pedido
            </h1>
            <p className="text-[#a7b0c6] mt-1">
              Gracias por confiar en <span className="text-[#19d3da]">TechParts</span>
            </p>
          </div>

          <div className="text-right text-sm text-[#a7b0c6]">
            <p><strong>ID:</strong> {orden.id.replace("orden_", "")}</p>
            <p><strong>Fecha:</strong> {fecha}</p>
          </div>
        </header>

        {/* DATOS DEL CLIENTE */}
        <section className="mb-6">
          <h2 className="text-xl font-semibold text-[#19d3da] mb-2">
            Datos del cliente
          </h2>

          <div className="text-sm space-y-1">
            <p><strong>Correo:</strong> {orden.email}</p>

            {orden.entrega === "domicilio" ? (
              <>
                <p><strong>Dirección:</strong> {orden.direccion}</p>

                {orden.referencia && (
                  <p><strong>Referencia:</strong> {orden.referencia}</p>
                )}

                {orden.telefono && (
                  <p><strong>Teléfono:</strong> {orden.telefono}</p>
                )}
              </>
            ) : (
              <>
                <p><strong>Entrega:</strong> Recojo en tienda</p>
                <p><strong>Dirección:</strong> —</p>
                <p><strong>Referencia:</strong> —</p>
                <p><strong>Teléfono:</strong> —</p>
              </>
            )}

            <p>
              <strong>Método de pago:</strong>{" "}
              <span className="uppercase">{orden.metodoPago}</span>
            </p>
          </div>
        </section>

        {/* PRODUCTOS */}
        <section className="mb-6">
          <h2 className="text-xl font-semibold text-[#19d3da] mb-3">
            Productos adquiridos
          </h2>

          <div className="bg-[#151a2b] rounded-xl p-4">
            {orden.items.map((item, i) => (
              <div
                key={i}
                className="flex justify-between border-b border-[#1f2536] py-2 text-sm"
              >
                <span>
                  {item.qty}× {item.title}
                </span>
                <span>Bs {item.priceBs}</span>
              </div>
            ))}
          </div>
        </section>

        {/* TOTALES */}
        <section className="text-right space-y-1">
          <p className="text-lg font-bold text-[#3b82f6]">
            Total: Bs {orden.totalBs}
          </p>
          <p className="text-sm text-[#a7b0c6]">
            (≈ ${orden.totalUsd} USD)
          </p>
        </section>

        {/* BOTÓN VOLVER */}
        <div className="text-center mt-8">
          <Link
            to="/miscompras"
            className="inline-block bg-[#3b82f6] text-white px-6 py-3 rounded-xl hover:bg-[#2563eb] glow"
          >
            Volver a mis compras
          </Link>
        </div>
      </div>
    </main>
  );
}
