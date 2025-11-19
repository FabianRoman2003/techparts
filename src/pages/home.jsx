import { Link } from "react-router-dom";
import Features from "../components/features";
import ProductCard from "../components/productcard";
import Footer from "../components/footer";
import useReveal from "../hooks/usereveal";
import { useEffect } from "react";
import { getUserRole } from "../lib/auth-roles";
export default function Home() {
  useReveal();
  useEffect(() => {
  async function probarRol() {
    const rol = await getUserRole("user_demo"); // el id que muestras en la captura
    console.log("ROL de user_demo =>", rol);
  }
  probarRol();
}, []);


  return (
    <>
      <main className="container py-10 sm:py-16 space-y-16">
        {/* ================= HERO ================= */}
        <section className="text-center reveal glass soft-shadow py-14 rounded-2xl">
          <h1 className="text-3xl sm:text-5xl font-bold text-[#3b82f6] mb-4 leading-snug">
            Tu Hardware Gamer al Mejor Precio
          </h1>

          <p className="text-[#a7b0c6] max-w-2xl mx-auto mb-8 text-sm sm:text-base">
            Encuentra tarjetas gráficas, procesadores, memorias RAM, periféricos
            y todos los componentes que tu setup necesita. Calidad garantizada.
          </p>

          <Link
            to="/catalogo"
            className="bg-[#3b82f6] hover:bg-[#2563eb] text-white font-medium px-8 py-3 rounded-xl text-lg glow transition-all"
          >
            Explorar Catálogo
          </Link>
        </section>

        {/* ================= FEATURES ================= */}
        <Features />

        {/* =============== PRODUCTOS DESTACADOS =============== */}
        <section className="reveal">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10 text-[#e6ecff]">
            Productos destacados
          </h2>

          <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">

            <ProductCard
              id="dest1"
              title="GeForce RTX 4070 Ti"
              price="$799"
              image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7yFTM-qq6zNVoqa6sCZDeN9HOAu1fcrT94w&s"
              desc="12GB GDDR6X • Ray Tracing • DLSS 3"
            />

            <ProductCard
              id="dest2"
              title="Ryzen 7 7800X3D"
              price="$429"
              image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-qvcMzd9sftHVovS4zIQ4gmHSqmEs0HpLDQ&s"
              desc="8 núcleos • 5.0 GHz • Socket AM5"
            />

            <ProductCard
              id="dest3"
              title="Corsair Vengeance 32 GB DDR5"
              price="$139"
              image="https://m.media-amazon.com/images/I/61EVf-QxpvL.jpg"
              desc="6000 MHz CL36 • RGB"
            />

            <ProductCard
              id="dest4"
              title="Samsung 980 PRO SSD 1 TB"
              price="$99"
              image="https://m.media-amazon.com/images/I/812DsfxDSVL.jpg"
              desc="NVMe Gen4 • 7000 MB/s • M.2"
            />

          </div>

          {/* CTA debajo de destacados */}
          <div className="text-center mt-10">
            <Link
              to="/catalogo"
              className="bg-[#19d3da] hover:bg-[#14aab3] text-black font-semibold px-6 py-3 rounded-xl glow transition-all"
            >
              Ver más productos
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
