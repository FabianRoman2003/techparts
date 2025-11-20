// src/pages/home.jsx
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";

const TC = 9.9;

export default function Home() {
  const [destacados, setDestacados] = useState([]);

  // Cargar productos destacados
  useEffect(() => {
    async function load() {
      try {
        const snap = await getDocs(collection(db, "productos"));
        const lista = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));

        // Los 4 primeros como destacados
        setDestacados(lista.slice(0, 4));
      } catch (err) {
        console.error("Error cargando destacados:", err);
      }
    }
    load();
  }, []);

  return (
    <main className="space-y-20 pb-20">

      {/* ========================= HERO ========================= */}
      <section className="relative w-full h-[75vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://www.notebookcheck.biz/fileadmin/Notebooks/News/_nc3/Nvidia_GeForce_RTX_4090_Founders_Edition_review.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="relative text-center max-w-3xl px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#e6ecff] drop-shadow-lg">
            Rendimiento de otro planeta 🚀
          </h1>
          <p className="text-[#a7b0c6] mt-4 text-lg">
            La mejor tienda gamer de Bolivia — Hardware original, garantía 1 año,
            envíos y soporte técnico real.
          </p>

          <Link
            to="/catalogo"
            className="inline-block mt-6 px-8 py-3 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-2xl shadow-lg text-lg glow"
          >
            Explorar catálogo
          </Link>

          <p className="mt-4 text-sm text-[#19d3da]">
            Tipo de Cambio: <b>1 USD = Bs {TC}</b>
          </p>
        </div>
      </section>

      {/* ========================= BENEFICIOS ========================= */}
      <section className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {[
          {
            icon: "🚚",
            title: "Envíos a todo Bolivia",
            desc: "Entrega rápida y segura.",
          },
          {
            icon: "🛡️",
            title: "Garantía de 1 año",
            desc: "En todos los componentes.",
          },
          {
            icon: "💳",
            title: "Múltiples métodos de pago",
            desc: "Tarjeta, QR y efectivo.",
          },
          {
            icon: "⚡",
            title: "Productos originales",
            desc: "Nada de usados o refurbished.",
          },
        ].map((b, i) => (
          <div
            key={i}
            className="glass soft-shadow p-6 rounded-2xl text-center"
          >
            <div className="text-4xl mb-2">{b.icon}</div>
            <h3 className="font-semibold text-[#e6ecff]">{b.title}</h3>
            <p className="text-sm text-[#a7b0c6]">{b.desc}</p>
          </div>
        ))}
      </section>

      {/* ========================= CATEGORÍAS ========================= */}
      <section className="container space-y-6">
        <h2 className="text-3xl font-bold text-[#e6ecff]">
          Compra por categoría
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { id: "gpu", img: "https://i.imgur.com/fLdJw6r.jpeg", name: "GPUs" },
            { id: "cpu", img: "https://i.imgur.com/TV1n8zm.jpeg", name: "CPUs" },
            { id: "ram", img: "https://i.imgur.com/AgNnGSI.jpeg", name: "RAM" },
            { id: "ssd", img: "https://i.imgur.com/NmwzXvJ.jpeg", name: "SSD" },
            {
              id: "perifericos",
              img: "https://i.imgur.com/YoIfm0R.jpeg",
              name: "Periféricos",
            },
          ].map((c) => (
            <Link
              key={c.id}
              to={`/catalogo?cat=${c.id}`}
              className="relative group rounded-2xl overflow-hidden soft-shadow"
            >
              <img
                src={c.img}
                className="w-full h-32 object-cover opacity-70 group-hover:opacity-100 transition-all"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20"></div>
              <p className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white drop-shadow-lg">
                {c.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================= DESTACADOS ========================= */}
      <section className="container space-y-6">
        <h2 className="text-3xl font-bold text-[#e6ecff]">
          Productos destacados ⭐
        </h2>

        {destacados.length === 0 ? (
          <p className="text-[#a7b0c6]">Cargando productos...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {destacados.map((p) => (
              <Link
                key={p.id}
                to={`/producto/${p.id}`}
                className="glass soft-shadow rounded-2xl p-4 hover:-translate-y-1 transition-all"
              >
                <img
                  src={p.imagen}
                  className="h-40 w-full object-contain rounded-lg"
                />
                <h3 className="mt-3 font-semibold text-[#e6ecff]">
                  {p.titulo}
                </h3>
                <p className="text-[#a7b0c6] text-sm">{p.marca}</p>

                <p className="mt-2 text-[#3b82f6] font-bold">
                  Bs {p.precioBs}
                </p>
                <p className="text-xs text-[#a7b0c6]">(${p.precioUsd} USD)</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ========================= FOOTER ========================= */}
      <footer className="mt-20 border-t border-[#1f2536] pt-10 pb-6 text-center text-[#a7b0c6]">
        <p>© {new Date().getFullYear()} TechParts Bolivia — Todos los derechos reservados.</p>
        <p className="text-sm mt-2">
          Atención al cliente: <span className="text-[#19d3da]">+591 60714312</span>
        </p>
      </footer>
    </main>
  );
}
