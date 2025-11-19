// src/pages/admin/productos.jsx
import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function ProductosAdmin() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // 📝 Estado del formulario
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    precio: "",
    stock: "",
    categoria_id: "gpu",
    marca: "",
    imagen: "",
  });

  const [editId, setEditId] = useState(null); // null = creando, string = editando

  // 🔥 CARGAR PRODUCTOS
  async function cargarProductos() {
    try {
      setCargando(true);
      const snap = await getDocs(collection(db, "productos"));
      const lista = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setProductos(lista);
      setError("");
    } catch (err) {
      console.error("Error al cargar productos:", err);
      setError("No se pudieron cargar los productos.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  // 🔄 MANEJAR CAMBIOS DEL FORM
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // 🧹 LIMPIAR FORM
  function resetForm() {
    setForm({
      titulo: "",
      descripcion: "",
      precio: "",
      stock: "",
      categoria_id: "gpu",
      marca: "",
      imagen: "",
    });
    setEditId(null);
  }

  // 💾 GUARDAR (CREAR / EDITAR)
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Validaciones simples
    if (!form.titulo || !form.descripcion || !form.marca) {
      setError("Título, descripción y marca son obligatorios.");
      return;
    }
    if (!form.precio || isNaN(Number(form.precio))) {
      setError("El precio debe ser un número.");
      return;
    }
    if (!form.stock || isNaN(Number(form.stock))) {
      setError("El stock debe ser un número.");
      return;
    }

    const payload = {
      titulo: form.titulo,
      descripcion: form.descripcion,
      precio: Number(form.precio),
      stock: Number(form.stock),
      categoria_id: form.categoria_id,
      marca: form.marca,
      imagen: form.imagen,
    };

    try {
      if (editId) {
        // ✏ EDITAR
        const ref = doc(db, "productos", editId);
        await updateDoc(ref, payload);
      } else {
        // ➕ CREAR
        await addDoc(collection(db, "productos"), payload);
      }

      await cargarProductos();
      resetForm();
    } catch (err) {
      console.error("Error guardando producto:", err);
      setError("Ocurrió un error al guardar el producto.");
    }
  }

  // ✏ CARGAR EN FORM PARA EDITAR
  function handleEdit(prod) {
    setEditId(prod.id);
    setForm({
      titulo: prod.titulo ?? "",
      descripcion: prod.descripcion ?? "",
      precio: prod.precio ?? "",
      stock: prod.stock ?? "",
      categoria_id: prod.categoria_id ?? "gpu",
      marca: prod.marca ?? "",
      imagen: prod.imagen ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 🗑 ELIMINAR
  async function handleDelete(id) {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;
    try {
      await deleteDoc(doc(db, "productos", id));
      setProductos((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error eliminando producto:", err);
      setError("Ocurrió un error al eliminar.");
    }
  }

  return (
    <main className="container py-10 space-y-10">
      <h1 className="text-3xl font-bold text-[#3b82f6] text-center">
        Panel de productos (Admin)
      </h1>

      {/* ⚠ MENSAJE DE ERROR */}
      {error && (
        <div className="glass soft-shadow border border-red-500/40 text-red-300 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* 🧾 FORMULARIO CREAR / EDITAR */}
      <section className="glass soft-shadow p-6 rounded-2xl space-y-4">
        <h2 className="text-xl font-semibold text-[#e6ecff]">
          {editId ? "Editar producto" : "Nuevo producto"}
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="text-sm text-[#a7b0c6]">Título</label>
            <input
              name="titulo"
              value={form.titulo}
              onChange={handleChange}
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
              placeholder="GeForce RTX 4070 Ti"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm text-[#a7b0c6]">Descripción</label>
            <textarea
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg min-h-[80px]"
              placeholder="12GB GDDR6X • Ray Tracing • DLSS 3"
            />
          </div>

          <div>
            <label className="text-sm text-[#a7b0c6]">Precio (USD)</label>
            <input
              name="precio"
              value={form.precio}
              onChange={handleChange}
              type="number"
              step="0.01"
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm text-[#a7b0c6]">Stock</label>
            <input
              name="stock"
              value={form.stock}
              onChange={handleChange}
              type="number"
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
            />
          </div>

          <div>
            <label className="text-sm text-[#a7b0c6]">Categoría</label>
            <select
              name="categoria_id"
              value={form.categoria_id}
              onChange={handleChange}
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
            >
              <option value="gpu">Tarjetas gráficas</option>
              <option value="cpu">Procesadores</option>
              <option value="ram">Memorias RAM</option>
              <option value="ssd">Discos SSD</option>
              <option value="perifericos">Periféricos</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-[#a7b0c6]">Marca</label>
            <input
              name="marca"
              value={form.marca}
              onChange={handleChange}
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
              placeholder="NVIDIA, AMD, Intel..."
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm text-[#a7b0c6]">
              URL de imagen (por ahora)
            </label>
            <input
              name="imagen"
              value={form.imagen}
              onChange={handleChange}
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
              placeholder="https://..."
            />
          </div>

          <div className="md:col-span-2 flex gap-3 mt-2">
            <button
              type="submit"
              className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-lg glow"
            >
              {editId ? "Guardar cambios" : "Crear producto"}
            </button>

            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-transparent border border-[#3b82f6] text-[#3b82f6] px-4 py-2 rounded-lg"
              >
                Cancelar edición
              </button>
            )}
          </div>
        </form>
      </section>

      {/* 📋 LISTA DE PRODUCTOS */}
      <section className="glass soft-shadow p-6 rounded-2xl">
        <h2 className="text-xl font-semibold text-[#e6ecff] mb-4">
          Lista de productos
        </h2>

        {cargando ? (
          <p className="text-[#a7b0c6]">Cargando productos...</p>
        ) : productos.length === 0 ? (
          <p className="text-[#a7b0c6]">No hay productos registrados.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-[#a7b0c6] border-b border-[#151a2b]">
                  <th className="py-2 pr-4">Título</th>
                  <th className="py-2 pr-4">Categoría</th>
                  <th className="py-2 pr-4">Precio</th>
                  <th className="py-2 pr-4">Stock</th>
                  <th className="py-2 pr-4">Marca</th>
                  <th className="py-2 pr-4">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-[#151a2b] hover:bg-[#151a2b]"
                  >
                    <td className="py-2 pr-4">{p.titulo}</td>
                    <td className="py-2 pr-4">{p.categoria_id}</td>
                    <td className="py-2 pr-4">${p.precio}</td>
                    <td className="py-2 pr-4">{p.stock}</td>
                    <td className="py-2 pr-4">{p.marca}</td>
                    <td className="py-2 pr-4 flex gap-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="text-xs bg-[#3b82f6] text-white px-2 py-1 rounded"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-xs bg-red-500/80 text-white px-2 py-1 rounded"
                      >
                        Eliminar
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
