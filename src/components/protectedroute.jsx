import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/authcontext";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, role, loading } = useAuth();

  if (loading) {
    return <p className="text-center py-10">Cargando...</p>;
  }

  // No está logueado
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Rol no permitido
  if (allowedRoles && !allowedRoles.includes(role)) {
    return (
      <p className="text-center text-red-500 py-10 text-xl">
        ❌ Acceso denegado — No tienes permisos.
      </p>
    );
  }

  // Si está logueado y su rol está permitido
  return children ? children : <Outlet />;
}
