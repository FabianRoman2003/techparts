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
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState(""); // ⭐ NUEVO

  // ⭐ NUEVO — FILTROS
  const [filtro, setFiltro] = useState({
    categoria: "todas",
    marca: "",
    busqueda: "",
    precioMin: "",
    precioMax: "",
  });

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

  // ================= CARGAR CATEGORÍAS =================
  async function cargarCategorias() {
    try {
      const snap = await getDocs(collection(db, "categorias"));
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setCategorias(lista);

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
    cargarCategorias();
  }, []);

  // ================= FORM HANDLERS =================
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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
    setSuccessMsg("");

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
        await updateDoc(doc(db, "productos", editId), payload);
        setSuccessMsg("✔ Producto editado correctamente."); // ⭐ NUEVO
      } else {
        await addDoc(collection(db, "productos"), payload);
        setSuccessMsg("✔ Producto creado correctamente."); // ⭐ NUEVO
      }

      setTimeout(() => setSuccessMsg(""), 3000);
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

      setSuccessMsg("✔ Producto eliminado correctamente."); // ⭐ NUEVO
      setTimeout(() => setSuccessMsg(""), 3000);

    } catch (err) {
      console.error("Error eliminando producto:", err);
      setError("Ocurrió un error al eliminar.");
    }
  }

  // ================= FILTRO =================
  const productosFiltrados = productos.filter((p) => {
    if (
      filtro.busqueda &&
      !p.titulo.toLowerCase().includes(filtro.busqueda.toLowerCase()) &&
      !p.marca.toLowerCase().includes(filtro.busqueda.toLowerCase())
    )
      return false;

    if (filtro.categoria !== "todas" && p.categoria_id !== filtro.categoria)
      return false;

    if (
      filtro.marca &&
      p.marca.toLowerCase() !== filtro.marca.toLowerCase()
    )
      return false;

    if (filtro.precioMin && p.precioBs < Number(filtro.precioMin))
      return false;

    if (filtro.precioMax && p.precioBs > Number(filtro.precioMax))
      return false;

    return true;
  });

  // ================= RENDER =================
  return (
    <main className="container py-10 space-y-10">

      <h1 className="text-3xl font-bold text-[#3b82f6] text-center">
        Gestión de Productos
      </h1>

      {/* MENSAJE DE ÉXITO ⭐ */}
      {successMsg && (
        <div className="glass soft-shadow border border-green-500/40 text-green-300 px-4 py-3 rounded-xl text-sm">
          {successMsg}
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div className="glass soft-shadow border border-red-500/40 text-red-300 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* FORM */}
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
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm text-[#a7b0c6]">Descripción</label>
            <textarea
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg min-h-[80px]"
            />
          </div>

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
              {categorias.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-[#a7b0c6]">Marca</label>
            <input
              name="marca"
              value={form.marca}
              onChange={handleChange}
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm text-[#a7b0c6]">URL de imagen</label>
            <input
              name="imagen"
              value={form.imagen}
              onChange={handleChange}
              className="bg-[#151a2b] text-[#e6ecff] w-full mt-1 px-3 py-2 rounded-lg"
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

      {/* FILTROS */}
      <section className="glass soft-shadow p-4 rounded-2xl grid grid-cols-1 md:grid-cols-4 gap-4">

        {/* BUSCAR */}
        <div className="flex flex-col">
          <label className="text-sm text-[#a7b0c6]">Buscar</label>
          <input
            className="bg-[#151a2b] text-[#e6ecff] px-3 py-2 rounded-lg mt-1"
            placeholder="RTX, Ryzen, Corsair..."
            value={filtro.busqueda}
            onChange={(e) =>
              setFiltro({ ...filtro, busqueda: e.target.value })
            }
          />
        </div>

        {/* CATEGORÍA */}
        <div className="flex flex-col">
          <label className="text-sm text-[#a7b0c6]">Categoría</label>
          <select
            className="bg-[#151a2b] text-[#e6ecff] px-3 py-2 rounded-lg mt-1"
            value={filtro.categoria}
            onChange={(e) =>
              setFiltro({ ...filtro, categoria: e.target.value })
            }
          >
            <option value="todas">Todas</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </div>

        {/* MARCA */}
        <div className="flex flex-col">
          <label className="text-sm text-[#a7b0c6]">Marca</label>
          <input
            className="bg-[#151a2b] text-[#e6ecff] px-3 py-2 rounded-lg mt-1"
            placeholder="Intel, AMD, NVIDIA..."
            value={filtro.marca}
            onChange={(e) =>
              setFiltro({ ...filtro, marca: e.target.value })
            }
          />
        </div>

        {/* PRECIO */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-[#a7b0c6]">Precio (Bs)</label>
          <input
            type="number"
            placeholder="Mínimo"
            className="bg-[#151a2b] text-[#e6ecff] px-3 py-2 rounded-lg"
            value={filtro.precioMin}
            onChange={(e) =>
              setFiltro({ ...filtro, precioMin: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Máximo"
            className="bg-[#151a2b] text-[#e6ecff] px-3 py-2 rounded-lg"
            value={filtro.precioMax}
            onChange={(e) =>
              setFiltro({ ...filtro, precioMax: e.target.value })
            }
          />
        </div>

      </section>

      {/* LISTA */}
      <section className="glass soft-shadow p-6 rounded-2xl">
        <h2 className="text-xl font-semibold text-[#e6ecff] mb-4">
          Lista de productos
        </h2>

        {cargando ? (
          <p className="text-[#a7b0c6]">Cargando productos...</p>
        ) : productosFiltrados.length === 0 ? (
          <p className="text-[#a7b0c6]">No se encontraron productos.</p>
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
                {productosFiltrados.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-[#151a2b] hover:bg-[#151a2b]"
                  >
                    <td className="py-2 pr-4">{p.titulo}</td>

                    <td className="py-2 pr-4">
                      {categorias.find((c) => c.id === p.categoria_id)
                        ?.nombre || p.categoria_id}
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
