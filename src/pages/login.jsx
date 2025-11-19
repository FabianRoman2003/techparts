import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { getUserRole } from "../lib/auth-roles";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const cred = await signInWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const uid = cred.user.uid;
      const role = await getUserRole(uid);

      if (role === "admin") navigate("/admin");
      else if (role === "vendedor") navigate("/vendedor");
      else navigate("/");
    } catch (err) {
      console.error(err);
      setError("Correo o contraseña incorrectos.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0d12] px-4">
      <div className="bg-[#121622]/70 backdrop-blur-xl rounded-2xl p-8 w-full max-w-sm border border-[#1f2536] shadow-2xl animate-fadeIn">

        <h1 className="text-3xl font-bold text-center text-[#3b82f6] mb-6">
          Iniciar sesión
        </h1>

        {error && (
          <p className="text-[#ff6b6b] bg-[#1a0f0f] border border-[#ff6b6b]/40 p-2 rounded-lg text-sm text-center mb-3">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="email"
            type="email"
            placeholder="Correo electrónico"
            className="w-full bg-[#151a2b] text-[#e6ecff] rounded-xl px-4 py-3 border border-transparent hover:border-[#3b82f6]/40 transition-all"
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="Contraseña"
            className="w-full bg-[#151a2b] text-[#e6ecff] rounded-xl px-4 py-3 border border-transparent hover:border-[#3b82f6]/40 transition-all"
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full py-3 bg-[#3b82f6] hover:bg-[#2563eb] rounded-xl text-white font-semibold transition-all shadow-lg"
          >
            Iniciar sesión
          </button>

        </form>

        <p className="text-sm text-center mt-5 text-[#a7b0c6]">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="text-[#19d3da] hover:text-[#3b82f6]">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
}
