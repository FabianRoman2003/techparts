import { useState } from "react";
import { useCart } from "../context/cartcontext";
import { useAuth } from "../context/authcontext";
import { createOrder } from "../lib/orders";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, totalBs, totalUsd, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    entrega: "tienda",
    pago: "",
    direccion: "",
    referencia: "",
    telefono: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    if (cart.length === 0) {
      setErrorMsg("⚠️ Tu carrito está vacío.");
      return;
    }

    if (!form.pago) {
      setErrorMsg("⚠️ Selecciona un método de pago.");
      return;
    }

    if (form.entrega === "domicilio") {
      if (!form.direccion.trim()) {
        setErrorMsg("⚠️ Ingresa tu dirección en Cochabamba.");
        return;
      }
      if (!form.telefono.trim()) {
        setErrorMsg("⚠️ Ingresa un teléfono de contacto.");
        return;
      }
    }

    setLoading(true);

    try {
      // 🔥 LLAMADA A createOrder (YA NO ROMPE)
      const res = await createOrder({
        user,
        cart,
        totalBs,
        totalUsd,
        entrega: form.entrega,
        pago: form.pago,
        direccion: form.direccion,
        referencia: form.referencia,
        telefono: form.telefono,
      });

      // ❗ SI createOrder devolvió error
      if (res.error) {
        setErrorMsg("⚠️ " + res.error);
        setLoading(false);
        return;
      }

      // 🔥 SI TODO OK → navegar con el ID REAL
      clearCart();
      navigate(`/comprobante/${res.id}`);

    } catch (err) {
      console.error("❌ Error inesperado:", err);
      setErrorMsg("⚠️ Ocurrió un error inesperado. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container py-10 text-[#e6ecff] max-w-3xl space-y-8">

      <h1 className="text-3xl font-bold text-[#3b82f6] mb-3">Finalizar compra</h1>
      <p className="text-[#a7b0c6]">Completa los datos para confirmar tu pedido.</p>

      {/* 🔥 MENSAJE DE ERROR BONITO */}
      {errorMsg && (
        <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg text-sm">
          {errorMsg}
        </div>
      )}

      {/* METODO DE ENTREGA */}
      <section className="bg-[#121622] border border-[#1f2536] p-6 rounded-2xl soft-shadow">
        <h2 className="text-xl font-semibold mb-4 text-[#19d3da]">Método de entrega</h2>

        <label className="flex items-start gap-3 mb-3">
          <input
            type="radio"
            name="entrega"
            value="tienda"
            checked={form.entrega === "tienda"}
            onChange={handleChange}
          />
          <span>
            <strong>Recojo en tienda</strong> — Pago en efectivo o QR al recoger.
            <br />Garantía oficial de 1 año.
          </span>
        </label>

        <label className="flex items-start gap-3">
          <input
            type="radio"
            name="entrega"
            value="domicilio"
            checked={form.entrega === "domicilio"}
            onChange={handleChange}
          />
          <span>
            <strong>Envío a domicilio (Cochabamba)</strong> — Pago al recibir.
            <br />Puedes <strong>probar el producto</strong> antes de pagarlo.
          </span>
        </label>

        {form.entrega === "domicilio" && (
          <div className="mt-5 grid gap-4">
            <input
              name="direccion"
              placeholder="Dirección completa"
              value={form.direccion}
              onChange={handleChange}
              className="bg-[#151a2b] px-4 py-2 rounded-lg text-sm"
            />

            <input
              name="referencia"
              placeholder="Referencia (opcional)"
              value={form.referencia}
              onChange={handleChange}
              className="bg-[#151a2b] px-4 py-2 rounded-lg text-sm"
            />

            <input
              name="telefono"
              placeholder="Teléfono"
              value={form.telefono}
              onChange={handleChange}
              className="bg-[#151a2b] px-4 py-2 rounded-lg text-sm"
            />
          </div>
        )}
      </section>

      {/* MÉTODO DE PAGO */}
      <section className="bg-[#121622] border border-[#1f2536] p-6 rounded-2xl soft-shadow">
        <h2 className="text-xl font-semibold text-[#19d3da] mb-4">Método de pago</h2>

        {form.entrega === "tienda" && (
          <>
            <label className="flex gap-3 mb-2">
              <input
                type="radio"
                name="pago"
                value="efectivo"
                checked={form.pago === "efectivo"}
                onChange={handleChange}
              />
              Efectivo en tienda
            </label>

            <label className="flex gap-3">
              <input
                type="radio"
                name="pago"
                value="qr"
                checked={form.pago === "qr"}
                onChange={handleChange}
              />
              QR en tienda
            </label>
          </>
        )}

        {form.entrega === "domicilio" && (
          <>
            <label className="flex gap-3 mb-2">
              <input
                type="radio"
                name="pago"
                value="efectivo"
                checked={form.pago === "efectivo"}
                onChange={handleChange}
              />
              Efectivo al recibir
            </label>

            <label className="flex gap-3">
              <input
                type="radio"
                name="pago"
                value="qr"
                checked={form.pago === "qr"}
                onChange={handleChange}
              />
              QR al recibir
            </label>
          </>
        )}
      </section>

      {/* RESUMEN */}
      <section className="bg-[#121622] border border-[#1f2536] p-6 rounded-2xl soft-shadow">
        <h2 className="text-xl font-semibold mb-4 text-[#19d3da]">Resumen de compra</h2>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between py-2 border-b border-[#1f2536]">
            <span>{item.qty}× {item.title}</span>
            <span>Bs {item.priceBs * item.qty}</span>
          </div>
        ))}

        <div className="flex justify-between mt-4 text-lg font-bold text-[#3b82f6]">
          <span>Total</span>
          <span>Bs {totalBs}</span>
        </div>
      </section>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full text-lg py-3 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold glow"
      >
        {loading ? "Procesando..." : "Confirmar pedido"}
      </button>
    </main>
  );
}
