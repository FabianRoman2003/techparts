// src/pages/admin/ordenes.jsx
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

// Mensajes de notificación según estado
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
        mensaje: `Tu pedido #${idCorto} ya salió a reparto. Pronto lo recibirás.`,
      };
    case "entregada":
      return {
        titulo: "📦 Pedido entregado",
        mensaje: `Tu pedido #${idCorto} fue marcado como entregado. Gracias por tu compra.`,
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

export default function AdminOrdenes() {
  const [ordenes, setOrdenes] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [busqueda, setBusqueda] = useState("");

  // =================== CARGAR ÓRDENES ===================
  useEffect(() => {
    async function load() {
      try {
        const snap = await getDocs(collection(db, "ordenes"));
        let lista = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));

        // ordenar por fecha real
        lista.sort((a, b) => {
          const fa = a.creado_en?.seconds || 0;
          const fb = b.creado_en?.seconds || 0;
          return fb - fa; // más nuevas primero
        });

        setOrdenes(lista);
      } catch (err) {
        console.error("❌ Error cargando órdenes:", err);
      } finally {
        setCargando(false);
      }
    }
    load();
  }, []);

  // =================== CAMBIAR ESTADO ===================
  async function cambiarEstado(id, nuevoEstado) {
    try {
      const refOrden = doc(db, "ordenes", id);
      const snap = await getDoc(refOrden);

      if (!snap.exists()) {
        console.warn("Orden no encontrada:", id);
        return;
      }

      const data = snap.data();
      const idCorto = id.replace("orden_", "");

      // 1) SI SE CANCELA → restaurar stock y BORRAR ORDEN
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

        // Borrar la orden de Firestore
        await deleteDoc(refOrden);

        // Quitar de la lista en pantalla
        setOrdenes((prev) => prev.filter((o) => o.id !== id));

        // Notificación al cliente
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

      // 2) CUALQUIER OTRO ESTADO (pendiente, aprobada, en_camino, entregada)
      await updateDoc(refOrden, { estado: nuevoEstado });

      setOrdenes((prev) =>
        prev.map((o) =>
          o.id === id ? { ...o, estado: nuevoEstado } : o
        )
      );

      // Notificación al cliente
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
      console.error("❌ Error actualizando estado:", err);
      alert("No se pudo actualizar el estado.");
    }
  }

  // =================== FILTROS ===================
  const ordenesFiltradas = ordenes
    .filter((o) => {
      if (filtroEstado === "todos") return true;
      return o.estado === filtroEstado;
    })
    .filter((o) => {
      if (!busqueda.trim()) return true;
      const t = busqueda.toLowerCase();

      return (
        o.email?.toLowerCase().includes(t) ||
        o.id.toLowerCase().includes(t)
      );
    });

  if (cargando) return <p className="text-center py-10">Cargando órdenes...</p>;

  return (
    <main className="container py-10 text-[#e6ecff] space-y-6">

      {/* ====== HEADER ====== */}
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#3b82f6]">Gestión de Órdenes</h1>
          <p className="text-sm text-[#a7b0c6]">
            Administra el flujo completo de pedidos.
          </p>
        </div>

        <div className="flex flex-col items-stretch md:items-end gap-2">
          <label className="text-xs text-[#a7b0c6]">
            Buscar por correo o ID
          </label>
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="bg-[#151a2b] border border-[#1f2536] rounded-lg px-3 py-2 text-sm w-72"
            placeholder="cliente@gmail.com o ID"
          />
        </div>
      </header>

      {/* ====== FILTROS ====== */}
      <section className="bg-[#121622] border border-[#1f2536] rounded-2xl p-4 flex flex-wrap gap-2 text-sm">
        <button
          onClick={() => setFiltroEstado("todos")}
          className={`px-4 py-2 rounded-lg ${
            filtroEstado === "todos" ? "bg-[#3b82f6] text-white" : "bg-[#151a2b]"
          }`}
        >
          Todas
        </button>

        {ESTADOS.map((est) => (
          <button
            key={est}
            onClick={() => setFiltroEstado(est)}
            className={`px-4 py-2 rounded-lg ${
              filtroEstado === est
                ? "bg-[#3b82f6] text-white"
                : "bg-[#151a2b]"
            }`}
          >
            {LABEL_ESTADO[est]}
          </button>
        ))}
      </section>

      {/* ====== LISTA DE ÓRDENES ====== */}
      {ordenesFiltradas.length === 0 ? (
        <p className="text-[#a7b0c6]">No hay órdenes con estos filtros.</p>
      ) : (
        <div className="space-y-6">
          {ordenesFiltradas.map((o) => (
            <div
              key={o.id}
              className="bg-[#121622] border border-[#151a2b] p-6 rounded-xl soft-shadow"
            >
              {/* ENCABEZADO */}
              <div className="flex flex-col md:flex-row justify-between mb-4">
                <div>
                  <p className="font-bold text-xl">
                    Orden #{o.id.replace("orden_", "")}
                  </p>
                  <p className="text-sm text-[#a7b0c6]">
                    Cliente: <span className="text-white">{o.email}</span>
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[#19d3da] font-bold text-xl">Bs {o.totalBs}</p>
                  <p className="text-xs text-[#a7b0c6]">
                    (${o.totalUsd} USD)
                  </p>
                </div>
              </div>

              {/* ENTREGA / PAGO */}
              <div className="grid grid-cols-1 md:grid-cols-3 text-sm gap-2 mb-4">
                <p>Entrega: {o.entrega || "No especificado"}</p>
                <p>
                  Pago:{" "}
                  <span className="uppercase">
                    {o.metodoPago || o.pago || "No especificado"}
                  </span>
                </p>
                <p>
                  Estado:
                  <span className="ml-2 px-2 py-1 rounded bg-[#151a2b]">
                    {LABEL_ESTADO[o.estado] || o.estado}
                  </span>
                </p>
              </div>

              {/* DIRECCIÓN + REFERENCIA + TELÉFONO */}
              <div className="text-sm mb-4 space-y-1">
                <p>
                  Dirección:{" "}
                  <span className="text-[#e6ecff]">
                    {o.direccion || "No proporcionada"}
                  </span>
                </p>
                <p>
                  Referencia:{" "}
                  <span className="text-[#e6ecff]">
                    {o.referencia || "No proporcionada"}
                  </span>
                </p>
                <p>
                  Teléfono:{" "}
                  <span className="text-[#e6ecff]">
                    {o.telefono || "No registrado"}
                  </span>
                </p>
              </div>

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
                    <span className="text-[#3b82f6]">Bs {it.priceBs}</span>
                  </div>
                ))}
              </div>

              {/* CAMBIO DE ESTADO */}
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <p className="text-xs text-[#a7b0c6]">
                  Cambiar estado de la orden:
                </p>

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
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
