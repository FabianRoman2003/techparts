// src/pages/catalogo.jsx
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";
import ProductCard from "../components/productcard";
import { useSearchParams } from "react-router-dom"; // ⭐ AGREGADO

const TC = 9.9;

export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [searchParams] = useSearchParams(); // ⭐ AGREGADO

  const [filtro, setFiltro] = useState({
    categoria: "todas",
    marca: "",
    busqueda: "",
    precioMin: "",
    precioMax: "",
  });

  useEffect(() => {
    async function load() {
      // CARGAR PRODUCTOS
      const snap = await getDocs(collection(db, "productos"));
      let lista = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      lista = lista.filter(
        (p) => p.titulo && p.precioBs && p.precioUsd && p.imagen
      );

      setProductos(lista);

      // CARGAR CATEGORÍAS
      const snapCat = await getDocs(collection(db, "categorias"));
      const listaCat = snapCat.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setCategorias(listaCat);
    }

    load();
  }, []);

  // ⭐ Nuevo: aplicar categoría desde la URL
  useEffect(() => {
    const cat = searchParams.get("cat"); // gpu, cpu, ram, ssd...

    if (cat) {
      setFiltro((f) => ({
        ...f,
        categoria: cat, // filtrar automáticamente
      }));
    }
  }, [searchParams]);

  // FILTRADO
  const filtrados = productos.filter((p) => {
    if (
      filtro.busqueda &&
      !p.titulo.toLowerCase().includes(filtro.busqueda.toLowerCase()) &&
      !p.marca.toLowerCase().includes(filtro.busqueda.toLowerCase())
    )
      return false;

    if (filtro.categoria !== "todas" && p.categoria_id !== filtro.categoria)
      return false;

    if (filtro.marca && p.marca.toLowerCase() !== filtro.marca.toLowerCase())
      return false;

    if (filtro.precioMin && p.precioBs < Number(filtro.precioMin))
      return false;

    if (filtro.precioMax && p.precioBs > Number(filtro.precioMax))
      return false;

    return true;
  });

  // LIMPIAR FILTROS
  const resetFiltros = () =>
    setFiltro({
      categoria: "todas",
      marca: "",
      busqueda: "",
      precioMin: "",
      precioMax: "",
    });

  return (
    <main className="container py-10 space-y-10">

      {/* HEADER */}
      <header className="bg-[#121622] border border-[#1f2536] rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold text-[#e6ecff]">Catálogo</h1>
        <p className="text-sm text-[#a7b0c6]">
          1 USD = <b className="text-[#19d3da]">Bs {TC}</b>
        </p>
      </header>

      {/* FILTROS */}
      <section className="bg-[#121622] border border-[#1f2536] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-4 gap-4">

        {/* BUSCAR */}
        <div className="flex flex-col">
          <label className="text-sm text-[#a7b0c6]">Buscar</label>
          <input
            type="text"
            value={filtro.busqueda}
            onChange={(e) =>
              setFiltro({ ...filtro, busqueda: e.target.value })
            }
            placeholder="GPU, Procesador, Corsair..."
            className="bg-[#151a2b] text-[#e6ecff] rounded-lg px-3 py-2 mt-1"
          />
        </div>

        {/* CATEGORÍA */}
        <div className="flex flex-col">
          <label className="text-sm text-[#a7b0c6]">Categoría</label>
          <select
            value={filtro.categoria}
            onChange={(e) =>
              setFiltro({ ...filtro, categoria: e.target.value })
            }
            className="bg-[#151a2b] text-[#e6ecff] rounded-lg px-3 py-2 mt-1"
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
            type="text"
            value={filtro.marca}
            onChange={(e) =>
              setFiltro({ ...filtro, marca: e.target.value })
            }
            placeholder="NVIDIA, AMD, Intel..."
            className="bg-[#151a2b] text-[#e6ecff] rounded-lg px-3 py-2 mt-1"
          />
        </div>

        {/* PRECIO */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-[#a7b0c6]">Precio (Bs)</label>

          <input
            type="number"
            placeholder="Mínimo"
            value={filtro.precioMin}
            onChange={(e) =>
              setFiltro({ ...filtro, precioMin: e.target.value })
            }
            className="bg-[#151a2b] text-[#e6ecff] rounded-lg px-3 py-2"
          />

          <input
            type="number"
            placeholder="Máximo"
            value={filtro.precioMax}
            onChange={(e) =>
              setFiltro({ ...filtro, precioMax: e.target.value })
            }
            className="bg-[#151a2b] text-[#e6ecff] rounded-lg px-3 py-2"
          />
        </div>

        {/* BOTÓN LIMPIAR */}
        <div className="md:col-span-4 flex justify-center">
          <button
            onClick={resetFiltros}
            className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-6 py-2 rounded-lg glow mt-2"
          >
            Limpiar filtros
          </button>
        </div>
      </section>

      {/* LISTA DE PRODUCTOS */}
      <section className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
        {filtrados.length === 0 ? (
          <p className="text-[#a7b0c6]">No se encontraron productos.</p>
        ) : (
          filtrados.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              title={p.titulo}
              priceUsd={p.precioUsd}
              priceBs={p.precioBs}
              image={p.imagen}
              desc={p.descripcion}
            />
          ))
        )}
      </section>

    </main>
  );
}
