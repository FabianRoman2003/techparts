// src/pages/vendedor/dashboard.jsx
import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  getDoc,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import { enviarNotificacion } from "../../lib/notificaciones";
import { Link } from "react-router-dom";

const ESTADOS = [
  "pendiente",
  "aprobada",
  "en_camino",
  "entregada",
  "cancelada",
];

const LABEL_ESTADO = {
  pendiente: "Pendiente",
  aprobada: "Aprobada",
  en_camino: "En camino",
  entregada: "Entregada",
  cancelada: "Cancelada",
};

function buildNotificacionTexto(idCorto, nuevoEstado) {
  switch (nuevoEstado) {
    case "aprobada":
      return {
        titulo: "✅ Tu pedido fue aprobado",
        mensaje: `Tu pedido #${idCorto} ha sido aprobado. Estamos preparando tu orden.`,
      };
    case "en_camino":
      return {
        titulo: "🚚 Tu pedido está en camino",
        mensaje: `Tu pedido #${idCorto} ya salió a reparto.`,
      };
    case "entregada":
      return {
        titulo: "📦 Pedido entregado",
        mensaje: `Tu pedido #${idCorto} fue entregado. ¡Gracias por tu compra!`,
      };
    case "cancelada":
      return {
        titulo: "❌ Pedido cancelado",
        mensaje: `Tu pedido #${idCorto} fue cancelado. Si fue un error, contáctanos.`,
      };
    default:
      return null;
  }
}

export default function VendedorDashboard() {
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(true);

  // =================== CARGAR ÓRDENES ===================
  useEffect(() => {
    async function load() {
      try {
        const snap = await getDocs(collection(db, "ordenes"));
        let lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

        // más nuevas primero
        lista.sort((a, b) => {
          const fa = a.creado_en?.seconds || 0;
          const fb = b.creado_en?.seconds || 0;
          return fb - fa;
        });

        setOrdenes(lista);
      } catch (err) {
        console.error("❌ Error cargando órdenes:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // =================== CAMBIAR ESTADO ===================
  async function cambiarEstado(id, nuevoEstado) {
    try {
      const refOrden = doc(db, "ordenes", id);
      const snap = await getDoc(refOrden);

      if (!snap.exists()) return;
      const data = snap.data();
      const idCorto = id.replace("orden_", "");

      // 🛑 Si ya está ENTREGADA, no se toca nunca más
      if (data.estado === "entregada") {
        alert("Esta orden ya está marcada como ENTREGADA y no se puede modificar.");
        return;
      }

      // 🟥 CANCELADA → restaurar stock + borrar orden
      if (nuevoEstado === "cancelada") {
        if (Array.isArray(data.items)) {
          for (const item of data.items) {
            if (!item.id || !item.qty) continue;

            const refProducto = doc(db, "productos", item.id);
            const snapProd = await getDoc(refProducto);

            if (snapProd.exists()) {
              const p = snapProd.data();
              await updateDoc(refProducto, {
                stock: (p.stock || 0) + (item.qty || 0),
              });
            }
          }
        }

        await deleteDoc(refOrden);
        setOrdenes((prev) => prev.filter((o) => o.id !== id));

        if (data.usuario_uid) {
          const textos = buildNotificacionTexto(idCorto, "cancelada");
          if (textos) {
            await enviarNotificacion({
              usuario_uid: data.usuario_uid,
              titulo: textos.titulo,
              mensaje: textos.mensaje,
              orden_id: id,
              estado: "cancelada",
            });
          }
        }

        return;
      }

      // 🟩 ENTREGADA → estado final, tampoco se toca luego
      if (nuevoEstado === "entregada") {
        await updateDoc(refOrden, { estado: "entregada" });

        setOrdenes((prev) =>
          prev.map((o) =>
            o.id === id ? { ...o, estado: "entregada" } : o
          )
        );

        if (data.usuario_uid) {
          const textos = buildNotificacionTexto(idCorto, "entregada");
          if (textos) {
            await enviarNotificacion({
              usuario_uid: data.usuario_uid,
              titulo: textos.titulo,
              mensaje: textos.mensaje,
              orden_id: id,
              estado: "entregada",
            });
          }
        }

        return;
      }

      // 🟦 Cambio normal
      await updateDoc(refOrden, { estado: nuevoEstado });

      setOrdenes((prev) =>
        prev.map((o) =>
          o.id === id ? { ...o, estado: nuevoEstado } : o
        )
      );

      if (data.usuario_uid) {
        const textos = buildNotificacionTexto(idCorto, nuevoEstado);
        if (textos) {
          await enviarNotificacion({
            usuario_uid: data.usuario_uid,
            titulo: textos.titulo,
            mensaje: textos.mensaje,
            orden_id: id,
            estado: nuevoEstado,
          });
        }
      }
    } catch (err) {
      console.error("❌ Error vendedor actualizando estado:", err);
      alert("No se pudo actualizar el estado.");
    }
  }

  if (loading) {
    return (
      <p className="text-center text-[#a7b0c6] py-10">
        Cargando órdenes...
      </p>
    );
  }

  return (
    <main className="container py-10 text-[#e6ecff] space-y-6">

      {/* HEADER + BOTÓN A PRODUCTOS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#19d3da]">
            Panel del Vendedor
          </h1>
          <p className="text-[#a7b0c6]">
            Gestiona los pedidos y actualiza su estado en tiempo real.
          </p>
        </div>

        <Link
          to="/vendedor/productos"
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-semibold soft-shadow"
        >
          🛠 Gestionar productos
        </Link>
      </div>

      {ordenes.length === 0 ? (
        <p className="text-[#a7b0c6]">No hay órdenes registradas.</p>
      ) : (
        <div className="space-y-6">
          {ordenes.map((o) => (
            <div
              key={o.id}
              className="bg-[#121622] border border-[#151a2b] p-6 rounded-xl soft-shadow"
            >
              {/* ENCABEZADO */}
              <div className="flex justify-between mb-3">
                <div>
                  <p className="font-bold text-lg">
                    Orden #{o.id.replace("orden_", "")}
                  </p>
                  <p className="text-sm text-[#a7b0c6]">
                    Cliente: <span className="text-white">{o.email}</span>
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-bold text-[#19d3da] text-xl">
                    Bs {o.totalBs}
                  </p>
                  <p className="text-xs text-[#a7b0c6]">
                    (${o.totalUsd} USD)
                  </p>
                </div>
              </div>

              {/* ENTREGA / PAGO / ESTADO */}
              <div className="grid grid-cols-1 md:grid-cols-3 text-sm gap-2 mb-4">
                <p>Entrega: {o.entrega}</p>
                <p>
                  Pago:{" "}
                  <span className="uppercase">
                    {o.metodoPago || o.pago}
                  </span>
                </p>
                <p>
                  Estado:{" "}
                  <span className="px-2 py-1 rounded bg-[#151a2b]">
                    {LABEL_ESTADO[o.estado] || o.estado}
                  </span>
                </p>
              </div>

              {/* DIRECCIÓN / REFERENCIA / TELÉFONO */}
              {o.entrega === "domicilio" ? (
                <div className="text-sm mb-4 space-y-1">
                  <p>
                    <span className="text-[#a7b0c6]">Dirección:</span>{" "}
                    <span className="text-[#e6ecff]">{o.direccion || "—"}</span>
                  </p>

                  <p>
                    <span className="text-[#a7b0c6]">Referencia:</span>{" "}
                    <span className="text-[#e6ecff]">{o.referencia || "—"}</span>
                  </p>

                  <p>
                    <span className="text-[#a7b0c6]">Teléfono:</span>{" "}
                    <span className="text-[#e6ecff]">{o.telefono || "—"}</span>
                  </p>
                </div>
              ) : (
                <div className="text-sm mb-4 space-y-1">
                  <p>
                    <span className="text-[#a7b0c6]">Entrega:</span>{" "}
                    Recojo en tienda
                  </p>
                </div>
              )}

              {/* ITEMS */}
              <div className="bg-[#151a2b] rounded-xl p-4 mb-4">
                <p className="font-semibold mb-2">Productos:</p>
                {o.items?.map((it, i) => (
                  <div
                    key={i}
                    className="flex justify-between border-b border-[#1f2536] py-1 text-sm"
                  >
                    <span>
                      {it.qty}× {it.title}
                    </span>
                    <span className="text-[#3b82f6]">
                      Bs {it.priceBs}
                    </span>
                  </div>
                ))}
              </div>

              {/* CAMBIO DE ESTADO */}
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <p className="text-xs text-[#a7b0c6]">
                  Actualizar estado:
                </p>

                {o.estado === "entregada" ? (
                  <p className="text-sm text-[#19d3da] font-semibold">
                    Pedido ENTREGADO ✅ (no modificable)
                  </p>
                ) : (
                  <select
                    value={o.estado}
                    onChange={(e) => cambiarEstado(o.id, e.target.value)}
                    className="bg-[#151a2b] rounded-lg px-3 py-2 border border-[#1f2536]"
                  >
                    {ESTADOS.map((est) => (
                      <option key={est} value={est}>
                        {LABEL_ESTADO[est]}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
