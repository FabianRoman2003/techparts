// src/tools/uploadProducts.jsx
import { db } from "../lib/firebase";
import { collection, doc, setDoc } from "firebase/firestore";

export default function UploadProducts() {
  const productos = [
    {
      titulo: "Audífonos HyperX Cloud Stinger",
      precioBs: 350,
      precioUsd: 35,
      imagen: "https://tus-imagenes.com/hyperx.png",
      categoria_id: "audifonos",
      descripcion: "Audífonos gamer ligeros con excelente sonido.",
      marca: "HyperX",
      stock: 10,
    },
    {
      titulo: "SSD Kingston 480GB",
      precioBs: 290,
      precioUsd: 29,
      imagen: "https://tus-imagenes.com/ssd.png",
      categoria_id: "almacenamiento",
      descripcion: "SSD rápido y confiable para PC.",
      marca: "Kingston",
      stock: 20,
    },

    // 👉 AGREGA AQUÍ MÁS PRODUCTOS
  ];

  async function subir() {
    for (const p of productos) {
      const id = p.titulo.toLowerCase().replace(/\s+/g, "_");
      await setDoc(doc(collection(db, "productos"), id), p);
      console.log("SUBIDO:", id);
    }
    alert("Productos subidos correctamente.");
  }

  return (
    <main className="container py-10 text-white">
      <h1 className="text-2xl">Subir productos masivamente</h1>
      <button
        onClick={subir}
        className="mt-4 bg-blue-600 px-4 py-2 rounded"
      >
        Subir ahora
      </button>
    </main>
  );
}
