// src/pages/producto.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/cartcontext";
import { useAuth } from "../context/authcontext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Producto() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { role } = useAuth();
  const [producto, setProducto] = useState(null);

  const bloqueado = role === "vendedor" || role === "admin";

  useEffect(() => {
    async function load() {
      try {
        const ref = doc(db, "productos", id);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setProducto({ id: snap.id, ...snap.data() });
        } else {
          setProducto("404");
        }
      } catch (err) {
        console.error("Error cargando producto:", err);
        setProducto("404");
      }
    }
    load();
  }, [id]);

  if (producto === null)
    return (
      <div className="text-center py-20 text-[#a7b0c6]">Cargando...</div>
    );

  if (producto === "404")
    return (
      <div className="text-center py-20 text-red-400 text-xl">
        Producto no encontrado
      </div>
    );

  return (
    <main className="container py-20">
      <div className="glass soft-shadow p-6 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex items-center justify-center">
          <div className="bg-[#0f1320] rounded-xl p-4 w-full max-w-[420px] h-[420px] flex items-center justify-center overflow-hidden">
            <img
              src={producto.imagen}
              alt={producto.titulo}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-[#3b82f6] mb-4">
            {producto.titulo}
          </h1>

          <p className="text-[#a7b0c6] mb-4 leading-relaxed">
            {producto.descripcion}
          </p>

          <p className="text-lg mt-2">
            <span className="text-[#7c5cff] font-semibold">Marca:</span>{" "}
            {producto.marca}
          </p>

          <p className="text-lg mt-2">
            <span className="text-[#7c5cff] font-semibold">Categoría:</span>{" "}
            {producto.categoria_id}
          </p>

          <div className="mt-6">
            <p className="text-4xl font-bold text-[#3b82f6]">
              Bs {producto.precioBs}
            </p>
            <p className="text-sm text-[#a7b0c6]">
              (${producto.precioUsd} USD)
            </p>
          </div>

          {/* ❌ Vendedor y admin NO pueden agregar */}
          {!bloqueado && (
            <button
              onClick={() =>
                addToCart({
                  id: producto.id,
                  title: producto.titulo,
                  priceUsd: producto.precioUsd,
                  priceBs: producto.precioBs,
                  image: producto.imagen,
                })
              }
              className="mt-6 bg-[#3b82f6] hover:bg-[#2563eb] text-white w-full py-3 rounded-lg text-lg glow transition-all"
            >
              Agregar al carrito
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
