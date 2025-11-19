// src/pages/catalogo.jsx
import { useEffect, useState } from "react";
import ProductCard from "../components/productcard";
import { db } from "../lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todos");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargar() {
      try {
        const ref = collection(db, "productos");
        const snap = await getDocs(ref);

        const lista = snap.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        console.log("🔥 FIREBASE RESPUESTA:", lista);
        setProductos(lista);
      } catch (err) {
        console.error("❌ Error cargando productos:", err);
      }

      setLoading(false);
    }

    cargar();
  }, []);

  // FILTRO
  const filtrados = productos.filter(p => {
    const text = busqueda.toLowerCase();
    const matchText =
      p.titulo?.toLowerCase().includes(text) ||
      p.descripcion?.toLowerCase().includes(text);

    const matchCat =
      categoria === "todos" ||
      p.categoria_id === categoria;

    return matchText && matchCat;
  });

  return (
    <main className="container py-16 space-y-12">
      
      <h1 className="text-3xl font-bold text-center text-[#3b82f6]">
        Catálogo de productos
      </h1>

      {/* FILTROS */}
      <div className="glass soft-shadow p-6 rounded-xl grid gap-6 sm:grid-cols-3">

        <div>
          <label className="text-sm text-[#a7b0c6]">Buscar</label>
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            type="text"
            placeholder="Buscar..."
            className="bg-[#151a2b] text-[#e6ecff] w-full mt-2 px-3 py-2 rounded-lg"
          />
        </div>

        <div>
          <label className="text-sm text-[#a7b0c6]">Categoría</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="bg-[#151a2b] text-[#e6ecff] w-full mt-2 px-3 py-2 rounded-lg"
          >
            <option value="todos">Todas</option>
            <option value="gpu">Tarjetas gráficas</option>
            <option value="cpu">Procesadores</option>
            <option value="ram">Memorias RAM</option>
            <option value="ssd">Discos SSD</option>
            <option value="perifericos">Periféricos</option>
          </select>
        </div>

      </div>

      {/* LISTA */}
      {loading ? (
        <p className="text-center text-[#a7b0c6]">Cargando productos...</p>
      ) : filtrados.length === 0 ? (
        <p className="text-center text-[#a7b0c6]">No se encontraron productos.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
          {filtrados.map(p => (
            <ProductCard
              key={p.id}
              id={p.id}
              title={p.titulo}
              price={p.precio}
              desc={p.descripcion}
              image={p.imagen}
            />
          ))}
        </div>
      )}

    </main>
  );
}
