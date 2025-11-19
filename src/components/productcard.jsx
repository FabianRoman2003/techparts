// src/components/productcard.jsx
import { Link } from "react-router-dom";
import { useCart } from "../context/cartcontext";

export default function ProductCard({ id, title, price, image, desc }) {
  const { addToCart } = useCart();

  return (
    <div className="glass soft-shadow p-4 rounded-2xl w-60 text-center transition-all hover:scale-[1.02]">
      
      <img
        src={image}
        alt={title}
        className="rounded-lg mb-3 h-36 w-full object-contain"
      />

      <h3 className="font-semibold">{title}</h3>

      <p className="text-[#a7b0c6] text-sm">{desc}</p>

      <p className="text-[#3b82f6] font-bold mt-2">${price}</p>

      <div className="flex flex-col gap-2 mt-3">

        <Link
          to={`/producto/${id}`}
          className="bg-[#151a2b] border border-[#3b82f6] text-[#3b82f6] py-2 rounded-lg text-sm"
        >
          Ver detalles
        </Link>

        <button
          onClick={() => addToCart({ id, title, price, image, qty: 1 })}
          className="bg-[#3b82f6] hover:bg-[#2563eb] text-white py-2 rounded-lg text-sm"
        >
          Agregar al carrito
        </button>

      </div>
    </div>
  );
}
