// src/components/protectedroute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/authcontext";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, role, loading } = useAuth();

  // ⏳ Mientras carga la sesión
  if (loading) {
    return (
      <p className="text-center py-10 text-[#a7b0c6]">
        Cargando...
      </p>
    );
  }

  // ❌ No está logueado → enviar a login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🔒 Si se especifican roles, verificar
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />; // o "/403" si quieres una página de error
  }

  // ✔ Acceso permitido
  return children ? children : <Outlet />;
}
