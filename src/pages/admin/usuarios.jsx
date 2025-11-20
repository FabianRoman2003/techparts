// src/pages/admin/usuarios.jsx
import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import {
  collection,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";

export default function UsuariosAdmin() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // BUSQUEDA Y FILTRO
  const [busqueda, setBusqueda] = useState("");
  const [filtroRol, setFiltroRol] = useState("todos");

  // FORMULARIO DE EDICIÓN
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    direccion: "",
    rol: "cliente",
  });

  // ----------------------
  // CARGAR USUARIOS
  // ----------------------
  async function cargarUsuarios() {
    try {
      setCargando(true);
      const snap = await getDocs(collection(db, "usuarios"));
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setUsuarios(lista);
      setError("");
    } catch (e) {
      console.error(e);
      setError("Error cargando usuarios.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarUsuarios();
  }, []);

  // ----------------------
  // FORMULARIO
  // ----------------------
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function resetForm() {
    setEditId(null);
    setForm({
      nombre: "",
      correo: "",
      telefono: "",
      direccion: "",
      rol: "cliente",
    });
  }

  // ----------------------
  // GUARDAR CAMBIOS
  // ----------------------
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const ref = doc(db, "usuarios", editId);
      await updateDoc(ref, {
        nombre: form.nombre,
        telefono: form.telefono,
        direccion: form.direccion,
        rol: form.rol,
      });

      cargarUsuarios();
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Error actualizando usuario.");
    }
  }

  // ----------------------
  // EDITAR
  // ----------------------
  function handleEdit(user) {
    setEditId(user.id);
    setForm({
      nombre: user.nombre ?? "",
      correo: user.correo ?? "",
      telefono: user.telefono ?? "",
      direccion: user.direccion ?? "",
      rol: user.rol ?? "cliente",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ----------------------
  // FILTRO Y BUSQUEDA
  // ----------------------
  const usuariosFiltrados = usuarios
    .filter((u) => {
      if (!busqueda.trim()) return true;
      const t = busqueda.toLowerCase();
      return (
        u.correo?.toLowerCase().includes(t) ||
        u.nombre?.toLowerCase().includes(t) ||
        u.id?.toLowerCase().includes(t)
      );
    })
    .filter((u) => {
      if (filtroRol === "todos") return true;
      return u.rol === filtroRol;
    });

  // ----------------------
  // RENDER
  // ----------------------
  return (
    <main className="container py-10 space-y-10 text-[#e6ecff]">

      <h1 className="text-3xl font-bold text-[#3b82f6] text-center">
        Gestión de Usuarios
      </h1>

      {/* BUSQUEDA + FILTRO */}
      <section className="glass soft-shadow p-4 rounded-xl flex flex-col md:flex-row gap-4 justify-between">

        <input
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por nombre, correo o UID..."
          className="bg-[#151a2b] px-4 py-2 rounded-lg w-full md:w-1/2"
        />

        <select
          value={filtroRol}
          onChange={(e) => setFiltroRol(e.target.value)}
          className="bg-[#151a2b] px-3 py-2 rounded-lg"
        >
          <option value="todos">Todos los roles</option>
          <option value="cliente">Clientes</option>
          <option value="admin">Administradores</option>
          <option value="vendedor">Vendedores</option>
          <option value="repartidor">Repartidores</option>
          <option value="soporte">Soporte</option>
        </select>
      </section>

      {/* FORMULARIO EDITAR */}
      {editId && (
        <section className="glass soft-shadow p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-3">
            Editar usuario
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label>Nombre</label>
              <input
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                className="bg-[#151a2b] px-3 py-2 rounded-lg w-full"
              />
            </div>

            <div>
              <label>Teléfono</label>
              <input
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                className="bg-[#151a2b] px-3 py-2 rounded-lg w-full"
              />
            </div>

            <div>
              <label>Rol</label>
              <select
                name="rol"
                value={form.rol}
                onChange={handleChange}
                className="bg-[#151a2b] px-3 py-2 rounded-lg w-full"
              >
                <option value="cliente">Cliente</option>
                <option value="admin">Administrador</option>
                <option value="vendedor">Vendedor</option>
                <option value="repartidor">Repartidor</option>
                <option value="soporte">Soporte</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label>Dirección</label>
              <input
                name="direccion"
                value={form.direccion}
                onChange={handleChange}
                className="bg-[#151a2b] px-3 py-2 rounded-lg w-full"
              />
            </div>

            <div className="md:col-span-2 flex gap-4">
              <button className="bg-[#3b82f6] hover:bg-[#2563eb] px-4 py-2 rounded-lg text-white">
                Guardar cambios
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="border border-[#3b82f6] px-4 py-2 rounded-lg text-[#3b82f6]"
              >
                Cancelar
              </button>
            </div>
          </form>
        </section>
      )}

      {/* LISTA DE USUARIOS */}
      <section className="glass soft-shadow p-6 rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Usuarios Registrados</h2>

        {cargando ? (
          <p>Cargando...</p>
        ) : usuariosFiltrados.length === 0 ? (
          <p>No hay usuarios registrados.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-[#151a2b] text-[#a7b0c6] text-left">
                  <th className="py-2 pr-4">Nombre</th>
                  <th className="py-2 pr-4">Correo</th>
                  <th className="py-2 pr-4">Rol</th>
                  <th className="py-2 pr-4">Teléfono</th>
                  <th className="py-2 pr-4">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {usuariosFiltrados.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-[#151a2b] hover:bg-[#151a2b]"
                  >
                    <td className="py-2 pr-4">{u.nombre}</td>
                    <td className="py-2 pr-4">{u.correo}</td>
                    <td className="py-2 pr-4 capitalize">{u.rol}</td>
                    <td className="py-2 pr-4">{u.telefono || "—"}</td>

                    <td className="py-2 pr-4">
                      <button
                        onClick={() => handleEdit(u)}
                        className="px-3 py-1 text-xs bg-blue-600 text-white rounded"
                      >
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

    </main>
  );
}
