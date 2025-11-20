// src/pages/admin/categorias.jsx
import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import {
  collection,
  getDocs,
  setDoc,
  deleteDoc,
  doc
} from "firebase/firestore";

export default function CategoriasAdmin() {
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    id: "",
    nombre: ""
  });

  const [editId, setEditId] = useState(null);

  // Cargar categorías
  async function cargar() {
    try {
      setCargando(true);
      const snap = await getDocs(collection(db, "categorias"));
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setCategorias(lista);
    } catch (err) {
      setError("Error cargando categorías");
      console.error(err);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  // Manejo de formulario
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function resetForm() {
    setForm({ id: "", nombre: "" });
    setEditId(null);
  }

  // Guardar / editar
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.id.trim() || !form.nombre.trim()) {
      setError("Ambos campos son obligatorios.");
      return;
    }

    try {
      await setDoc(doc(db, "categorias", form.id), {
        id: form.id,
        nombre: form.nombre
      });

      cargar();
      resetForm();
    } catch (err) {
      console.error(err);
      setError("Error guardando categoría");
    }
  }

  // Editar
  function handleEdit(cat) {
    setEditId(cat.id);
    setForm({ id: cat.id, nombre: cat.nombre });
  }

  // Eliminar
  async function handleDelete(id) {
    if (!confirm("¿Eliminar esta categoría?")) return;

    try {
      await deleteDoc(doc(db, "categorias", id));
      setCategorias((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      alert("Error al eliminar categoría.");
    }
  }

  return (
    <main className="container py-10 space-y-10 text-[#e6ecff]">

      <h1 className="text-3xl font-bold text-[#3b82f6] text-center">
        Gestión de Categorías
      </h1>

      {error && (
        <p className="text-red-400 glass p-3 rounded-xl">{error}</p>
      )}

      {/* FORM */}
      <section className="glass soft-shadow p-6 rounded-2xl">
        <h2 className="text-xl font-semibold">
          {editId ? "Editar categoría" : "Nueva categoría"}
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 mt-4">

          <div>
            <label>ID</label>
            <input
              name="id"
              value={form.id}
              onChange={handleChange}
              className="bg-[#151a2b] w-full px-3 py-2 rounded-lg"
              placeholder="gpu, cpu, ram..."
              disabled={!!editId}
            />
          </div>

          <div>
            <label>Nombre</label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className="bg-[#151a2b] w-full px-3 py-2 rounded-lg"
              placeholder="Procesadores"
            />
          </div>

          <div className="md:col-span-2 flex gap-3 mt-2">
            <button className="bg-[#3b82f6] px-4 py-2 rounded-lg text-white">
              {editId ? "Guardar cambios" : "Crear categoría"}
            </button>

            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="border border-[#3b82f6] px-4 py-2 rounded-lg text-[#3b82f6]"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      {/* LISTA */}
      <section className="glass soft-shadow p-6 rounded-2xl">
        <h2 className="text-xl font-semibold mb-4">Categorías registradas</h2>

        {cargando ? (
          <p>Cargando...</p>
        ) : categorias.length === 0 ? (
          <p>No hay categorías.</p>
        ) : (
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-[#151a2b] text-[#a7b0c6]">
                <th className="py-2 pr-4">ID</th>
                <th className="py-2 pr-4">Nombre</th>
                <th className="py-2 pr-4">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {categorias.map((c) => (
                <tr key={c.id} className="border-b border-[#151a2b]">
                  <td className="py-2 pr-4">{c.id}</td>
                  <td className="py-2 pr-4">{c.nombre}</td>
                  <td className="py-2 pr-4 flex gap-2">
                    <button
                      onClick={() => handleEdit(c)}
                      className="bg-blue-600 text-white px-2 py-1 rounded"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="bg-red-600 text-white px-2 py-1 rounded"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        )}
      </section>

    </main>
  );
}
