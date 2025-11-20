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

const TC = 9.9;

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]); // ⭐ NUEVO
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    precioUsd: "",
    stock: "",
    categoria_id: "",
    marca: "",
    imagen: "",
  });

  const [editId, setEditId] = useState(null);

  // ================= CARGAR PRODUCTOS =================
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
      console.error(err);
      setError("Error cargando productos.");
    } finally {
      setCargando(false);
    }
  }

  // ================= CARGAR CATEGORÍAS ================= ⭐
  async function cargarCategorias() {
    try {
      const snap = await getDocs(collection(db, "categorias"));
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setCategorias(lista);

      // Si no hay categoría seleccionada, selecciona la primera
      if (lista.length > 0 && !form.categoria_id) {
        setForm((f) => ({ ...f, categoria_id: lista[0].id }));
      }
    } catch (err) {
      console.error("Error cargando categorías:", err);
    }
  }

  // ================= INIT =================
  useEffect(() => {
    cargarProductos();
    cargarCategorias(); // ⭐ NECESARIO
  }, []);

  // ================= FORM HANDLERS =================
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm({
      titulo: "",
      descripcion: "",
      precioUsd: "",
      stock: "",
      categoria_id: categorias[0]?.id || "",
      marca: "",
      imagen: "",
    });
    setEditId(null);
  }

  // ================= GUARDAR PRODUCTO =================
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.titulo || !form.descripcion || !form.marca) {
      setError("Título, descripción y marca son obligatorios.");
      return;
    }
    if (!form.precioUsd || isNaN(Number(form.precioUsd))) {
      setError("El precio en USD debe ser un número.");
      return;
    }
    if (!form.stock || isNaN(Number(form.stock))) {
      setError("El stock debe ser un número.");
      return;
    }

    const precioUsd = Number(form.precioUsd);
    const precioBs = Math.round(precioUsd * TC);

    const payload = {
      titulo: form.titulo,
      descripcion: form.descripcion,
      precioUsd,
      precioBs,
      stock: Number(form.stock),
      categoria_id: form.categoria_id,
      marca: form.marca,
      imagen: form.imagen,
    };

    try {
      if (editId) {
        const ref = doc(db, "productos", editId);
        await updateDoc(ref, payload);
      } else {
        await addDoc(collection(db, "productos"), payload);
      }

      await cargarProductos();
      resetForm();
    } catch (err) {
      console.error("Error guardando producto:", err);
      setError("Ocurrió un error al guardar el producto.");
    }
  }

  // ================= EDITAR =================
  function handleEdit(prod) {
    setEditId(prod.id);
    setForm({
      titulo: prod.titulo ?? "",
      descripcion: prod.descripcion ?? "",
      precioUsd:
        prod.precioUsd ??
        (prod.precioBs ? (prod.precioBs / TC).toFixed(2) : ""),
      stock: prod.stock ?? "",
      categoria_id: prod.categoria_id ?? categorias[0]?.id,
      marca: prod.marca ?? "",
      imagen: prod.imagen ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ================= ELIMINAR =================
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

  // ================= RENDER =================
  return (
    <main className="container py-10 space-y-10">
      <h1 className="text-3xl font-bold text-[#3b82f6] text-center">
        Gestión de Productos
      </h1>

      {error && (
        <div className="glass soft-shadow border border-red-500/40 text-red-300 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* FORMULARIO */}
      <section className="glass soft-shadow p-6 rounded-2xl space-y-4">
        <h2 className="text-xl font-semibold text-[#e6ecff]">
          {editId ? "Editar producto" : "Nuevo producto"}
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">

          {/* TITULO */}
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

          {/* DESCRIPCIÓN */}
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

          {/* PRECIO */}
          <div>
            <label className="text-sm text-[#a7b0c6]">Precio (USD)</label>
            <input
              name="precioUsd"
              value={form.precioUsd}
              onChange={handleChange}
              type="number"
              step="0.01"
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
            />
          </div>

          {/* STOCK */}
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

          {/* CATEGORIA DINÁMICA ⭐ */}
          <div>
            <label className="text-sm text-[#a7b0c6]">Categoría</label>

            {categorias.length === 0 ? (
              <p className="text-xs text-[#a7b0c6] mt-1">
                No hay categorías registradas.
              </p>
            ) : (
              <select
                name="categoria_id"
                value={form.categoria_id}
                onChange={handleChange}
                className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
              >
                {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* MARCA */}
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

          {/* IMAGEN */}
          <div className="md:col-span-2">
            <label className="text-sm text-[#a7b0c6]">URL de imagen</label>
            <input
              name="imagen"
              value={form.imagen}
              onChange={handleChange}
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
              placeholder="https://..."
            />
          </div>

          {/* BOTONES */}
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

      {/* LISTA */}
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
                    <td className="py-2 pr-4">
                      {
                        categorias.find((c) => c.id === p.categoria_id)
                          ?.nombre || p.categoria_id
                      }
                    </td>
                    <td className="py-2 pr-4">
                      Bs {p.precioBs}{" "}
                      <span className="text-xs text-[#a7b0c6]">
                        (${p.precioUsd} USD)
                      </span>
                    </td>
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
