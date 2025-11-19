import { useCart } from "../context/cartcontext";
import { useState } from "react";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    direccion: "",
    metodoPago: "tarjeta",
  });
  const [done, setDone] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre || !form.correo || !form.direccion) {
      alert("Por favor completa todos los campos.");
      return;
    }
    setDone(true);
    clearCart();
  };

  if (done) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0b0d12] text-[#e6ecff]">
        <h2 className="text-3xl font-bold text-[#3b82f6] mb-3">
          ¡Compra completada! 🎉
        </h2>
        <p className="text-[#a7b0c6] mb-6">
          Gracias por tu compra, {form.nombre}. Te enviamos un correo a{" "}
          <span className="text-[#19d3da]">{form.correo}</span>.
        </p>
        <a
          href="/"
          className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-lg glow"
        >
          Volver al inicio
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0d12] text-[#e6ecff] py-10 px-6 md:px-16">
      <h2 className="text-2xl font-bold text-[#3b82f6] mb-6 text-center">
        Finalizar compra
      </h2>

      <div className="max-w-3xl mx-auto bg-[#121622] rounded-2xl shadow-lg p-8">
        <h3 className="text-lg font-semibold mb-4">Resumen del carrito</h3>

        {cart.length === 0 ? (
          <p className="text-[#a7b0c6] mb-6">Tu carrito está vacío.</p>
        ) : (
          <ul className="mb-6 space-y-2">
            {cart.map((item, i) => (
              <li
                key={i}
                className="flex justify-between border-b border-[#151a2b] pb-2"
              >
                <span>
                  {item.qty} × {item.title}
                </span>
                <span className="text-[#3b82f6]">{item.price}</span>
              </li>
            ))}
          </ul>
        )}

        <p className="text-right font-bold text-[#19d3da] mb-8">
          Total a pagar: ${totalPrice}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm text-[#a7b0c6]">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className="w-full bg-[#151a2b] text-[#e6ecff] rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-[#a7b0c6]">Correo</label>
            <input
              type="email"
              name="correo"
              value={form.correo}
              onChange={handleChange}
              className="w-full bg-[#151a2b] text-[#e6ecff] rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-[#a7b0c6]">Dirección</label>
            <textarea
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              className="w-full bg-[#151a2b] text-[#e6ecff] rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-[#a7b0c6]">Método de pago</label>
            <select
              name="metodoPago"
              value={form.metodoPago}
              onChange={handleChange}
              className="w-full bg-[#151a2b] text-[#e6ecff] rounded-lg px-3 py-2"
            >
              <option value="tarjeta">Tarjeta de crédito / débito</option>
              <option value="paypal">PayPal</option>
              <option value="transferencia">Transferencia bancaria</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white py-2 rounded-lg glow mt-6"
          >
            Confirmar compra
          </button>
        </form>
      </div>
    </div>
  );
}
