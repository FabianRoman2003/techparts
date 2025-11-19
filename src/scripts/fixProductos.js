import { db } from "../lib/firebase";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";

async function fixProductos() {
  try {
    console.log("🔧 Iniciando corrección de productos...");

    // === 1) LEER CATEGORÍAS ===
    const categoriasRef = collection(db, "categorias");
    const snapCat = await getDocs(categoriasRef);

    const categorias = {};
    snapCat.forEach((d) => {
      const data = d.data();
      categorias[data.id.toLowerCase()] = data.nombre;
    });

    console.log("📚 Categorías encontradas:", categorias);

    // === 2) LEER PRODUCTOS ===
    const productosRef = collection(db, "productos");
    const snapProd = await getDocs(productosRef);

    const productos = snapProd.docs.map((d) => ({
      _docRef: d.ref,
      id: d.id,
      ...d.data(),
    }));

    console.log("🧩 Productos encontrados:", productos);

    // === 3) PROCESAR Y CORREGIR ===
    for (const p of productos) {
      const categoriaID = (p.categoria_id ?? "").toLowerCase().trim();

      const nombreCategoria = categorias[categoriaID] || "Sin categoría";

      const updates = {
        categoria_id: categoriaID,
        categoria: nombreCategoria,
        titulo: p.titulo ?? "",
        descripcion: p.descripcion ?? "",
        imagen: p.imagen ?? "",
        marca: p.marca ?? "",
        precio: p.precio ?? 0,
        stock: p.stock ?? 0,
      };

      await updateDoc(p._docRef, updates);

      console.log(`✔ Producto corregido: ${p.id} →`, updates);
    }

    console.log("🎉 Corrección completada con éxito.");

  } catch (error) {
    console.error("❌ ERROR corrigiendo productos:", error);
  }
}

fixProductos();
