import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/cartcontext";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Producto() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    async function load() {
      const snap = await getDocs(collection(db, "productos"));
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const encontrado = lista.find((p) => p.id === id);
      setProducto(encontrado);
    }
    load();
  }, [id]);

  if (!producto)
    return (
      <div className="text-center py-20 text-[#a7b0c6]">Cargando...</div>
    );

  return (
    <main className="container py-20">
      <div className="glass soft-shadow p-6 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-10">

        <img
          src={producto.imagen}
          className="rounded-xl max-w-full h-auto object-contain"
        />

        <div>
          <h1 className="text-3xl font-bold text-[#3b82f6] mb-4">
            {producto.titulo}
          </h1>

          <p className="text-[#a7b0c6] mb-4">{producto.descripcion}</p>
          <p className="text-lg mt-2">
            <span className="text-[#7c5cff]">Marca:</span> {producto.marca}
          </p>

          <p className="text-lg mt-2">
            <span className="text-[#7c5cff]">Categoría:</span> {producto.categoria_id}
          </p>

          <p className="text-3xl font-bold mt-6 text-[#3b82f6]">
            ${producto.precio}
          </p>

          <button
            onClick={() =>
              addToCart({
                id: producto.id,
                title: producto.titulo,
                price: producto.precio,
                image: producto.imagen,
              })
            }
            className="mt-6 bg-[#3b82f6] hover:bg-[#2563eb] text-white w-full py-3 rounded-lg text-lg glow transition-all"
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </main>
  );
}
