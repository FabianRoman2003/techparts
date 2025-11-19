// src/pages/register.jsx
import { useState } from "react";
import { auth } from "../lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { createUserDocument } from "../lib/register-user";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const user = userCredential.user;

      await createUserDocument(user.uid, form.email, form.nombre);

      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Error: " + err.message);
    }
  };

  // 🔥 DISEÑO COMPLETAMENTE MODERNO 🔥
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0d12] px-4">
      <div className="bg-[#121622]/80 backdrop-blur-xl rounded-2xl p-8 w-full max-w-sm 
                      border border-[#1f2536] shadow-2xl soft-shadow animate-fadeIn">

        {/* TÍTULO */}
        <h1 className="text-3xl font-bold text-center text-[#3b82f6] mb-6">
          Crear cuenta
        </h1>

        {/* ERROR */}
        {error && (
          <p className="text-[#ff6b6b] bg-[#1a0f0f] border border-[#ff6b6b]/40 
                        p-2 rounded-lg text-sm text-center mb-4">
            {error}
          </p>
        )}

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* NOMBRE */}
          <div>
            <label className="text-sm text-[#a7b0c6]">Nombre completo</label>
            <input
              name="nombre"
              type="text"
              placeholder="Tu nombre"
              className="w-full bg-[#151a2b] text-[#e6ecff] rounded-xl px-4 py-3 mt-1 
                         focus-ring border border-transparent hover:border-[#3b82f6]/40 
                         transition-all outline-none"
              onChange={handleChange}
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm text-[#a7b0c6]">Correo electrónico</label>
            <input
              name="email"
              type="email"
              placeholder="ejemplo@correo.com"
              className="w-full bg-[#151a2b] text-[#e6ecff] rounded-xl px-4 py-3 mt-1 
                         focus-ring border border-transparent hover:border-[#3b82f6]/40 
                         transition-all outline-none"
              onChange={handleChange}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-[#a7b0c6]">Contraseña</label>
            <input
              name="password"
              type="password"
              placeholder="********"
              className="w-full bg-[#151a2b] text-[#e6ecff] rounded-xl px-4 py-3 mt-1 
                         focus-ring border border-transparent hover:border-[#3b82f6]/40 
                         transition-all outline-none"
              onChange={handleChange}
            />
          </div>

          {/* BOTÓN */}
          <button
            type="submit"
            className="w-full py-3 bg-[#3b82f6] hover:bg-[#2563eb] rounded-xl 
                       text-white font-semibold transition-all glow mt-2"
          >
            Registrarse
          </button>

        </form>

        {/* ENLACE A LOGIN */}
        <p className="text-sm text-center mt-5 text-[#a7b0c6]">
          ¿Ya tienes cuenta?{" "}
          <Link
            to="/login"
            className="text-[#19d3da] hover:text-[#3b82f6] font-medium"
          >
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </div>
  );
}
