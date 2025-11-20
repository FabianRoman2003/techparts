// src/components/header.jsx
import { useState, useEffect } from "react";
import { useCart } from "../context/cartcontext";
import { useAuth } from "../context/authcontext";
import { Link, useLocation } from "react-router-dom";

import {
  collection,
  query,
  where,
  onSnapshot
} from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Header() {
  const { totalItems, isOpen, setIsOpen } = useCart();
  const { user, role, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [notificaciones, setNotificaciones] = useState([]);

  const location = useLocation();

  // Ocultar carrito para admin y vendedor
  const hideCart =
    role === "admin" ||
    role === "vendedor" ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  const toggleCart = () => setIsOpen(!isOpen);

  // ================= NOTIFICACIONES EN TIEMPO REAL =================
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "notificaciones"),
      where("usuario_uid", "==", user.uid),
      where("leido", "==", false)
    );

    const unsub = onSnapshot(q, (snap) => {
      setNotificaciones(snap.docs.map((d) => d.data()));
    });

    return () => unsub();
  }, [user]);

  return (
    <header className="sticky top-0 z-50 bg-[#121622]/70 backdrop-blur-md border-b border-[#151a2b] soft-shadow">
      <div className="container flex items-center justify-between py-4">

        {/* LOGO */}
        <Link to="/" className="text-xl font-bold text-[#3b82f6] select-none">
          TechParts
        </Link>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Buscar GPU, CPU, RAM..."
          className="hidden md:block bg-[#151a2b] text-sm text-[#e6ecff] rounded-lg px-3 py-2 w-64 focus-ring"
        />

        {/* NAV DESKTOP */}
        <nav className="hidden md:flex items-center gap-5">

          <Link to="/catalogo" className="text-sm hover:text-[#3b82f6]">
            Catálogo
          </Link>

          {/* MIS COMPRAS (solo clientes) */}
          {user && role === "cliente" && (
            <Link to="/miscompras" className="text-sm hover:text-[#3b82f6]">
              Mis compras
            </Link>
          )}

          {/* CAMPANITA NOTIFICACIONES */}
          {user && role === "cliente" && (
            <Link to="/notificaciones" className="relative text-xl text-[#e6ecff]">
              🔔
              {notificaciones.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-[#19d3da] text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {notificaciones.length}
                </span>
              )}
            </Link>
          )}

          {role === "admin" && (
            <Link to="/admin" className="text-sm text-[#19d3da]">
              Panel Admin
            </Link>
          )}

          {role === "vendedor" && (
            <Link to="/vendedor" className="text-sm text-[#19d3da]">
              Panel Vendedor
            </Link>
          )}

          {!user ? (
            <>
              <Link to="/login" className="text-sm hover:text-[#3b82f6]">
                Iniciar sesión
              </Link>
              <Link to="/register" className="text-sm text-[#19d3da]">
                Registrarse
              </Link>
            </>
          ) : (
            <>
              <span className="text-sm text-[#a7b0c6]">
                Hola{" "}
                <span className="text-[#19d3da]">
                  {role === "admin"
                    ? "Administrador"
                    : role === "vendedor"
                    ? "Vendedor"
                    : user.email}
                </span>
              </span>

              <button onClick={logout} className="text-sm hover:text-[#ff6b6b]">
                Cerrar sesión
              </button>
            </>
          )}

          {/* CARRITO */}
          {!hideCart && (
            <button
              onClick={toggleCart}
              className="relative bg-[#3b82f6] hover:bg-[#2563eb] text-white px-3 py-2 rounded-lg glow"
            >
              🛒
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#19d3da] text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          )}
        </nav>

        {/* MENU MOVIL */}
        <button
          className="md:hidden text-[#e6ecff] text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#0b0d12]/95 p-6 space-y-4">

          <Link to="/catalogo" onClick={() => setMenuOpen(false)}>
            Catálogo
          </Link>

          {role === "cliente" && (
            <Link to="/miscompras" onClick={() => setMenuOpen(false)}>
              Mis compras
            </Link>
          )}

          {role === "admin" && (
            <Link to="/admin" className="text-[#19d3da]" onClick={() => setMenuOpen(false)}>
              Panel Admin
            </Link>
          )}

          {role === "vendedor" && (
            <Link to="/vendedor" className="text-[#19d3da]" onClick={() => setMenuOpen(false)}>
              Panel Vendedor
            </Link>
          )}

          {!user ? (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Iniciar sesión
              </Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}>
                Registrarse
              </Link>
            </>
          ) : (
            <button
              className="text-[#ff6b6b]"
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
            >
              Cerrar sesión
            </button>
          )}

          {/* Carrito móvil */}
          {!hideCart && (
            <button
              onClick={() => {
                setMenuOpen(false);
                toggleCart();
              }}
              className="bg-[#3b82f6] hover:bg-[#2563eb] text-white w-full py-2 rounded-lg"
            >
              🛒 Carrito ({totalItems})
            </button>
          )}
        </div>
      )}
    </header>
  );
}
