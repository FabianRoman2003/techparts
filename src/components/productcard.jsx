// src/components/productcard.jsx
import { useCart } from "../context/cartcontext";
import { useAuth } from "../context/authcontext";
import { Link } from "react-router-dom";

export default function ProductCard({
  id,
  title,
  priceUsd,
  priceBs,
  image,
  desc,
}) {
  const { addToCart } = useCart();
  const { role } = useAuth();

  const bloqueado = role === "vendedor" || role === "admin";

  return (
    <div className="bg-[#121622] border border-[#1f2536] p-4 rounded-2xl w-60 text-center hover:-translate-y-1 hover:shadow-xl transition-all">

      <Link to={`/producto/${id}`}>
        <img
          src={image}
          alt={title}
          className="rounded-lg mb-3 h-36 w-full object-contain"
        />
        <h3 className="font-semibold">{title}</h3>
        <p className="text-[#a7b0c6] text-sm">{desc}</p>
      </Link>

      <div className="mt-2">
        <p className="text-[#3b82f6] font-bold">Bs {priceBs}</p>
        <p className="text-xs text-[#a7b0c6]">(${priceUsd} USD)</p>
      </div>

      {/* ❌ Vendedor/admin NO pueden agregar al carrito */}
      {!bloqueado && (
        <button
          onClick={() =>
            addToCart({
              id,
              title,
              priceUsd,
              priceBs,
              image,
            })
          }
          className="mt-3 bg-[#3b82f6] hover:bg-[#2563eb] text-white w-full py-2 rounded-lg text-sm"
        >
          Agregar al carrito
        </button>
      )}
    </div>
  );
}
