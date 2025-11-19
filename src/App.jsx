// src/App.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./context/authcontext";

import Home from "./pages/home";
import Catalogo from "./pages/catalogo";
import Login from "./pages/login";
import Register from "./pages/register";
import Producto from "./pages/producto";
import Checkout from "./pages/checkout";

import Header from "./components/header";
import CartPanel from "./components/cartpanel";

import ProtectedRoute from "./components/protectedroute";
import AdminPanel from "./pages/admin/admin";

export default function App() {
  const { role } = useAuth();
  const location = useLocation();

  // 🔥 Ocultar carrito para admin, vendedor, login y register
  const hideCart =
    role === "admin" ||
    role === "vendedor" ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div className="bg-[#0b0d12] text-[#e6ecff] min-h-screen font-sans antialiased">

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/producto/:id" element={<Producto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* RUTA ADMIN */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminPanel />} />
        </Route>
      </Routes>

      {/* 🔥 SOLO CLIENTES — nunca admin, nunca vendedor, nunca login/register */}
      {!hideCart && <CartPanel />}
    </div>
  );
}
