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

        setDestacados(lista.slice(0, 4)); // primeros 4
      } catch (err) {
        console.error("Error cargando destacados:", err);
      }
    }
    load();
  }, []);

  return (
    <main className="space-y-24 pb-20">

      {/* =======================================================
          HERO PROFESIONAL
      ======================================================== */}
      <section className="relative w-full h-[78vh] flex items-center justify-center overflow-hidden rounded-b-[40px] soft-shadow">
        <img
          src="https://i.pinimg.com/736x/ab/58/6f/ab586f92ec2c47c9ec35074124457bda.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-[#0b0d12] opacity-80"></div>

        <div className="relative text-center max-w-3xl px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#e6ecff] drop-shadow-lg leading-tight">
            Hardware de Alto Rendimiento
          </h1>

          <p className="text-[#a7b0c6] mt-5 text-lg max-w-2xl mx-auto">
            Componentes originales con garantía real. Ensamblados de calidad y
            soporte técnico profesional. Tu PC gamer empieza aquí.
          </p>

          <Link
            to="/catalogo"
            className="inline-block mt-8 px-10 py-3 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-2xl text-xl glow transition-all"
          >
            Explorar catálogo
          </Link>

          <p className="mt-5 text-sm text-[#19d3da]">
            Tipo de Cambio: <b>1 USD = Bs {TC}</b>
          </p>
        </div>
      </section>

      {/* =======================================================
          BENEFICIOS
      ======================================================== */}
      <section className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {[
          {
            icon: "🚚",
            title: "Envíos a todo el país",
            desc: "Rápido, seguro y garantizado.",
          },
          {
            icon: "🛡️",
            title: "Garantía oficial 1 año",
            desc: "Apoyo técnico real en Bolivia.",
          },
          {
            icon: "💳",
            title: "Múltiples métodos de pago",
            desc: "QR, tarjeta, transferencia y efectivo.",
          },
          {
            icon: "⚙️",
            title: "Armado profesional",
            desc: "Tu PC gamer lista y optimizada.",
          },
        ].map((b, i) => (
          <div
            key={i}
            className="glass soft-shadow p-6 rounded-2xl text-center hover:-translate-y-1 transition-all"
          >
            <div className="text-4xl mb-2">{b.icon}</div>
            <h3 className="font-semibold text-[#e6ecff] text-lg">{b.title}</h3>
            <p className="text-sm text-[#a7b0c6] mt-1">{b.desc}</p>
          </div>
        ))}
      </section>

      {/* =======================================================
          CATEGORÍAS
      ======================================================== */}
      <section className="container space-y-6">
        <h2 className="text-3xl font-bold text-[#e6ecff]">
          Compra por categoría
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            {
              id: "gpu",
              name: "Tarjetas De Video",
              img: "https://e7.pngegg.com/pngimages/139/324/png-clipart-graphics-cards-video-adapters-geforce-micro-star-international-graphics-processing-unit-gddr5-sdram-graphics-card-computer-video-game.png",
            },
            {
              id: "cpu",
              name: "Procesadores",
              img: "https://www.tecnologianueva.com.mx/wp-content/uploads/2024/01/Cuales-son-los-mejores-procesadores-para-PC-800x533.jpg",
            },
            {
              id: "ram",
              name: "Memorias RAM",
              img: "https://img.freepik.com/vector-premium/chip-memoria-flash-ram-pc-hardware-ilustracion-vectorial_123447-5162.jpg",
            },
            {
              id: "ssd",
              name: "Discos SSD",
              img: "https://qloudea.com/blog/wp-content/uploads/2015/02/toshiba_19nm_HG6.jpg",
            },
            {
              id: "audifonos",
              name: "Audífonos Gamer",
              img: "https://i.blogs.es/25be06/auricularesjugonesap/1366_2000.jpg",
            },
          ].map((c) => (
            <Link
              key={c.id}
              to={`/catalogo?cat=${c.id}`}
              className="relative group rounded-2xl overflow-hidden soft-shadow hover:-translate-y-1 transition-all"
            >
              <img
                src={c.img}
                className="w-full h-32 object-cover opacity-70 group-hover:opacity-100 transition-all"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
              <p className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white drop-shadow-lg tracking-wide">
                {c.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* =======================================================
          DESTACADOS
      ======================================================== */}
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

    </main>
  );
}
