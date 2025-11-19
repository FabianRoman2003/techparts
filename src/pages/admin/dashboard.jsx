export default function AdminDashboard() {
  return (
    <main className="container py-16">
      <h1 className="text-3xl font-bold text-[#3b82f6] mb-8">
        Panel de administración
      </h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        
        <a
          href="/admin/productos"
          className="glass soft-shadow p-6 rounded-xl hover:-translate-y-1 transition-all"
        >
          <h2 className="text-xl font-bold mb-2">Gestión de productos</h2>
          <p className="text-[#a7b0c6]">Crear, editar o eliminar productos.</p>
        </a>

        <a
          href="/admin/categorias"
          className="glass soft-shadow p-6 rounded-xl hover:-translate-y-1 transition-all"
        >
          <h2 className="text-xl font-bold mb-2">Categorías</h2>
          <p className="text-[#a7b0c6]">Administrar categorías existentes.</p>
        </a>

        <a
          href="/admin/usuarios"
          className="glass soft-shadow p-6 rounded-xl hover:-translate-y-1 transition-all"
        >
          <h2 className="text-xl font-bold mb-2">Usuarios</h2>
          <p className="text-[#a7b0c6]">Roles, permisos y registros.</p>
        </a>

      </div>
    </main>
  );
}
