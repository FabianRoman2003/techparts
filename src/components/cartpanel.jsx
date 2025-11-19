import { useCart } from "../context/cartcontext";

export default function CartPanel() {
  const {
    cart,
    removeFromCart,
    clearCart,
    totalPrice,
    isOpen,
    setIsOpen,
  } = useCart();

  return (  
    <aside
      className={`fixed top-0 right-0 h-full w-80 bg-[#121622] border-l border-[#151a2b] shadow-lg p-6 text-[#e6ecff] overflow-y-auto transition-transform duration-300 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* CABECERA */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">🛒 Tu Carrito</h2>
        <button
          onClick={() => setIsOpen(false)}
          className="text-[#a7b0c6] hover:text-[#19d3da] text-sm"
        >
          ✖
        </button>
      </div>

      {/* PRODUCTOS */}
      {cart.length === 0 ? (
        <p className="text-[#a7b0c6]">Aún no hay productos.</p>
      ) : (
        <div>
          {cart.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between mb-4 border-b border-[#151a2b] pb-2"
            >
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-[#a7b0c6]">
                  {item.qty} × {item.price}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.title)}
                className="text-[#19d3da] hover:text-[#3b82f6] text-sm"
              >
                ✖
              </button>
            </div>
          ))}

          {/* TOTAL */}
          <div className="border-t border-[#151a2b] pt-4 mt-4">
            <p className="text-[#a7b0c6] text-sm">Total estimado:</p>
            <p className="text-2xl font-bold text-[#3b82f6]">${totalPrice}</p>
          </div>

          {/* ACCIONES */}
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-[#3b82f6] hover:bg-[#2563eb] text-white py-2 rounded-lg glow"
            >
              Finalizar compra
            </a>

            <button
              onClick={clearCart}
              className="bg-transparent border border-[#3b82f6] hover:bg-[#151a2b] text-[#3b82f6] py-2 rounded-lg"
            >
              Vaciar carrito
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
