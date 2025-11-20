// src/components/adminlayout.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/authcontext";

export default function AdminLayout({ children }) {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen flex bg-[#0b0d12] text-[#e6ecff]">

      {/* ===== SIDEBAR ===== */}
      <aside className="w-64 bg-[#121622]/80 backdrop-blur-lg border-r border-[#151a2b] soft-shadow p-6 flex flex-col">
        <h2 className="text-2xl font-bold text-[#3b82f6] mb-8">
          Admin TechParts
        </h2>

        <nav className="flex-1 space-y-4">
          <Link
            to="/admin/dashboard"
            className="block text-[#a7b0c6] hover:text-[#19d3da]"
          >
            📊 Dashboard
          </Link>

          <Link
            to="/admin/ordenes"
            className="block text-[#a7b0c6] hover:text-[#19d3da]"
          >
            🧾 Órdenes
          </Link>

          <Link
            to="/admin/productos"
            className="block text-[#a7b0c6] hover:text-[#19d3da]"
          >
            📦 Productos
          </Link>

          <Link
            to="/admin/usuarios"
            className="block text-[#a7b0c6] hover:text-[#19d3da]"
          >
            👤 Usuarios
          </Link>

          <Link
            to="/"
            className="block text-[#ff6b6b] hover:text-red-400 mt-6"
          >
            ← Volver a tienda
          </Link>
        </nav>

        <button
          onClick={logout}
          className="mt-6 bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-lg w-full"
        >
          Cerrar sesión
        </button>
      </aside>

      {/* ===== CONTENIDO PRINCIPAL ===== */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
