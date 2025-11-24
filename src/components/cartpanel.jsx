import { useCart } from "../context/cartcontext";
import { Link } from "react-router-dom";

export default function CartPanel() {
  const {
    cart,
    removeFromCart,
    clearCart,
    totalBs,
    totalUsd,
    isOpen,
    setIsOpen,
  } = useCart();

  return (
    <aside
      className={`fixed top-0 right-0 h-full w-80 bg-[#0f1320] border-l border-[#1c2235] shadow-2xl p-6 text-[#e6ecff] overflow-y-auto transition-transform duration-300 z-50 glass-soft ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
      style={{
        backdropFilter: "blur(12px)",
      }}
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold tracking-wide flex items-center gap-2">
          🛒 Carrito
        </h2>
        <button
          onClick={() => setIsOpen(false)}
          className="text-[#a7b0c6] hover:text-[#19d3da] text-lg transition"
        >
          ✖
        </button>
      </div>

      {/* SI EL CARRITO ESTÁ VACÍO */}
      {cart.length === 0 ? (
        <div className="text-center py-20 opacity-80">
          <p className="text-[#a7b0c6]">Tu carrito está vacío…</p>
          <p className="text-sm mt-1">Explora productos y agrega algo 😄</p>
        </div>
      ) : (
        <>
          {/* LISTA DE PRODUCTOS */}
          <div className="space-y-5">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 items-center border-b border-[#1f2536] pb-4"
              >
                {/* IMAGEN */}
                <img
                  src={item.image || item.imagen}
                  alt={item.title}
                  className="w-14 h-14 object-contain rounded-lg bg-[#151a2b] p-1 shadow"
                />

                {/* INFO DEL PRODUCTO */}
                <div className="flex-1">
                  <p className="font-semibold leading-tight">{item.title}</p>
                  <p className="text-xs text-[#a7b0c6]">
                    {item.qty} × Bs {item.priceBs}
                  </p>
                  <p className="text-sm text-[#3b82f6] font-bold mt-1">
                    Bs {item.priceBs * item.qty}
                  </p>
                </div>

                {/* BOTÓN QUITAR */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-[#ff6b6b] hover:text-[#ff4444] text-lg transition"
                >
                  ✖
                </button>
              </div>
            ))}
          </div>

          {/* TOTAL */}
          <div className="mt-6 border-t border-[#1c2235] pt-5">
            <p className="text-sm text-[#a7b0c6]">Total del carrito:</p>
            <p className="text-3xl font-bold text-[#19d3da]">
              Bs {totalBs}
            </p>
            <p className="text-xs text-[#a7b0c6]">
              (~ ${totalUsd.toFixed(2)} USD)
            </p>
          </div>

          {/* BOTONES */}
          <div className="mt-8 flex flex-col gap-3">
            <Link
              to="/checkout"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-gradient-to-r from-[#3b82f6] to-[#7c5cff] hover:opacity-90 text-white py-3 rounded-xl font-semibold tracking-wide shadow-md glow transition"
            >
              Finalizar compra
            </Link>

            <button
              onClick={clearCart}
              className="bg-transparent border border-[#3b82f6] hover:bg-[#151a2b] text-[#3b82f6] py-2 rounded-lg transition font-medium"
            >
              Vaciar carrito
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
