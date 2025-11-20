// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

// CONTEXT
import { useAuth } from "./context/authcontext";

// PUBLIC PAGES
import Home from "./pages/home";
import Catalogo from "./pages/catalogo";
import Producto from "./pages/producto";
import Checkout from "./pages/checkout";
import Login from "./pages/login";
import Register from "./pages/register";

// ADMIN
import AdminDashboard from "./pages/admin/dashboard";
import AdminOrdenes from "./pages/admin/ordenes";
import AdminProductos from "./pages/admin/productos";
import AdminUsuarios from "./pages/admin/usuarios";

// VENDEDOR
import VendedorDashboard from "./pages/vendedor/dashboard";
import VendedorOrden from "./pages/vendedor/orden";
import VendedorProductos from "./pages/vendedor/productos"; // <—— NUEVO

// CLIENTE
import MisCompras from "./pages/miscompras";
import Notificaciones from "./pages/notificaciones";

// LAYOUTS
import Layout from "./components/layout";
import AdminLayout from "./components/adminlayout";
import CategoriasAdmin from "./pages/admin/categorias";

// PROTECTION
import ProtectedRoute from "./components/protectedroute";
import Comprobante from "./pages/comprobante";

export default function App() {
  return (
    <Layout>
      <Routes>

        {/* ========================= PUBLIC ========================= */}
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/producto/:id" element={<Producto />} />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute allowedRoles={["cliente"]}>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
  path="/admin/categorias"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <CategoriasAdmin />
      </AdminLayout>
    </ProtectedRoute>
  }
/>


        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ========================= ADMIN ROOT ========================= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Navigate to="/admin/dashboard" replace />
            </ProtectedRoute>
          }
        />
        <Route
  path="/comprobante/:id"
  element={
    <ProtectedRoute allowedRoles={["cliente", "admin", "vendedor"]}>
      <Comprobante />
    </ProtectedRoute>
  }
/>


        {/* ========================= ADMIN ========================= */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/ordenes"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout>
                <AdminOrdenes />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/productos"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout>
                <AdminProductos />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/usuarios"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout>
                <AdminUsuarios />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* ========================= VENDEDOR ========================= */}
        <Route
          path="/vendedor"
          element={
            <ProtectedRoute allowedRoles={["vendedor", "admin"]}>
              <VendedorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendedor/orden/:id"
          element={
            <ProtectedRoute allowedRoles={["vendedor", "admin"]}>
              <VendedorOrden />
            </ProtectedRoute>
          }
        />

        <Route
          path="/vendedor/productos"
          element={
            <ProtectedRoute allowedRoles={["vendedor", "admin"]}>
              <VendedorProductos />
            </ProtectedRoute>
          }
        />

        {/* ========================= CLIENTE ========================= */}
        <Route
          path="/miscompras"
          element={
            <ProtectedRoute allowedRoles={["cliente"]}>
              <MisCompras />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notificaciones"
          element={
            <ProtectedRoute allowedRoles={["cliente"]}>
              <Notificaciones />
            </ProtectedRoute>
          }
        />

        {/* ========================= FALLBACK ========================= */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Layout>
  );
}
