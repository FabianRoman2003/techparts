// src/pages/notificaciones.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/authcontext";
import {
  collection,
  query,
  where,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Notificaciones() {
  const { user } = useAuth();
  const [notis, setNotis] = useState([]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "notificaciones"),
      where("usuario_uid", "==", user.uid)
    );

    const unsub = onSnapshot(q, (snap) => {
      const lista = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => b.creado_en.seconds - a.creado_en.seconds);

      setNotis(lista);
    });

    return () => unsub();
  }, [user]);

  async function marcarLeido(id) {
    await updateDoc(doc(db, "notificaciones", id), {
      leido: true,
    });
  }

  async function eliminarNoti(id) {
    await deleteDoc(doc(db, "notificaciones", id));
  }

  async function marcarTodas() {
    for (const n of notis) {
      if (!n.leido) {
        await updateDoc(doc(db, "notificaciones", n.id), {
          leido: true,
        });
      }
    }
  }

  async function eliminarTodas() {
    for (const n of notis) {
      await deleteDoc(doc(db, "notificaciones", n.id));
    }
  }

  if (!user) {
    return (
      <p className="text-center py-10 text-[#a7b0c6]">
        Inicia sesión para ver tus notificaciones.
      </p>
    );
  }

  return (
    <main className="container py-10 text-[#e6ecff] space-y-6">

      <h1 className="text-3xl font-bold text-[#3b82f6]">Notificaciones</h1>

      {notis.length > 0 && (
        <div className="flex gap-3">
          <button
            onClick={marcarTodas}
            className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-lg text-sm"
          >
            Marcar todas como leídas
          </button>

          <button
            onClick={eliminarTodas}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
          >
            Eliminar todas
          </button>
        </div>
      )}

      {notis.length === 0 ? (
        <p className="text-[#a7b0c6]">No tienes notificaciones.</p>
      ) : (
        <div className="space-y-4">
          {notis.map((n) => (
            <div
              key={n.id}
              className="glass soft-shadow p-4 border border-[#151a2b] rounded-xl flex flex-col gap-1"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-[#19d3da]">{n.titulo}</h3>

                <div className="flex gap-2">
                  {!n.leido && (
                    <button
                      onClick={() => marcarLeido(n.id)}
                      className="bg-[#19d3da] text-black px-2 py-1 rounded text-xs"
                    >
                      Marcar como leído
                    </button>
                  )}

                  {/* 🔥 botón eliminar individual */}
                  <button
                    onClick={() => eliminarNoti(n.id)}
                    className="bg-red-500/80 text-white px-2 py-1 rounded text-xs hover:bg-red-600"
                  >
                    Eliminar
                  </button>
                </div>
              </div>

              <p className="text-sm text-[#e6ecff]">{n.mensaje}</p>

              <p className="text-xs text-[#a7b0c6] mt-2">
                {new Date(n.creado_en.seconds * 1000).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
