// src/pages/login.jsx
import { useState } from "react";
import { useAuth } from "../context/authcontext";
import { auth } from "../lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function Login() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  // Mostrar mensaje si viene de logout ?bye=1
  const showLogoutMessage =
    new URLSearchParams(location.search).get("bye") === "1";

  // Si ya está logueado → mandar a home
  if (user) navigate("/");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError("Correo o contraseña incorrectos.");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4">

      <div className="w-full max-w-md py-10 text-[#e6ecff] space-y-6">

        <h1 className="text-3xl font-bold text-[#3b82f6] text-center">
          Iniciar sesión
        </h1>

        {/* MENSAJE ELEGANTE DE CIERRE DE SESIÓN */}
        {showLogoutMessage && (
          <div className="glass soft-shadow border border-[#19d3da]/40 text-[#19d3da] px-4 py-3 rounded-xl text-center text-sm">
            Sesión cerrada correctamente.
          </div>
        )}

        {error && (
          <div className="glass soft-shadow border border-red-500/40 text-red-300 px-4 py-3 rounded-xl text-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="glass soft-shadow p-6 rounded-2xl space-y-4"
        >
          <div>
            <label className="text-sm text-[#a7b0c6]">Correo electrónico</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-[#151a2b] mt-1 px-3 py-2 rounded-lg"
              placeholder="correo@gmail.com"
            />
          </div>

          <div>
            <label className="text-sm text-[#a7b0c6]">Contraseña</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full bg-[#151a2b] mt-1 px-3 py-2 rounded-lg"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold"
          >
            Entrar
          </button>
        </form>

        <p className="text-center text-[#a7b0c6]">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="text-[#19d3da] hover:text-[#3b82f6]">
            Regístrate aquí
          </Link>
        </p>

      </div>
    </main>
  );
}
