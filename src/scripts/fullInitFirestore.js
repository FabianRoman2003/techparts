// FULL FIREBASE INIT — TechParts E-commerce
import { db } from "../lib/firebase";
import {
  collection,
  doc,
  setDoc
} from "firebase/firestore";

// --------------------------------------
// CATEGORÍAS
// --------------------------------------
const categorias = [
  { id: "gpu", nombre: "Tarjetas gráficas" },
  { id: "cpu", nombre: "Procesadores" },
  { id: "ram", nombre: "Memorias RAM" },
  { id: "ssd", nombre: "Discos SSD" },
  { id: "perifericos", nombre: "Periféricos" },
];

// --------------------------------------
// PRODUCTOS
// --------------------------------------
const productos = [
  {
    id: "1",
    titulo: "GeForce RTX 4070 Ti",
    descripcion: "12GB GDDR6X • Ray Tracing • DLSS 3",
    precio: 799,
    stock: 8,
    categoria_id: "gpu",
    marca: "NVIDIA",
    imagen: "https://www.nvidia.com/content/dam/en-zz/Solutions/geforce/graphic-cards/40-series/rtx-4070ti.jpg",
  },
  {
    id: "2",
    titulo: "Ryzen 7 7800X3D",
    descripcion: "8 núcleos • 5.0 GHz • Socket AM5",
    precio: 429,
    stock: 12,
    categoria_id: "cpu",
    marca: "AMD",
    imagen: "https://www.amd.com/content/dam/amd/en/images/products/processors/ryzen7-7800x3d.png"
  },
];

// --------------------------------------
// USUARIOS
// --------------------------------------
const usuarios = [
  {
    uid: "user_demo",
    nombre: "Usuario Demo",
    telefono: "00000000",
    direccion: "N/A",
    rol: "cliente",
  }
];

// --------------------------------------
// PERFILES DE USUARIO (subcolección)
// --------------------------------------
const perfiles = [
  {
    uid: "user_demo",
    avatar: "",
    rol: "cliente",
  }
];

// --------------------------------------
// CARRITO (estructura completa)
// --------------------------------------
const carritoDemo = {
  usuario_uid: "user_demo",
  creado_en: new Date().toISOString()
};

const carritoItemsDemo = [
  {
    producto_id: "1",
    cantidad: 1,
    titulo: "GeForce RTX 4070 Ti",
    precio: 799,
    imagen: "https://www.nvidia.com/content/dam/en-zz/Solutions/geforce/graphic-cards/40-series/rtx-4070ti.jpg"
  }
];

// --------------------------------------
// ÓRDENES
// --------------------------------------
const ordenes = [
  {
    id: "orden_demo",
    usuario_uid: "user_demo",
    total: 799,
    estado: "pendiente",
    creado_en: new Date().toISOString(),
  }
];

// Nueva subcolección: items de la orden
const ordenItemsDemo = [
  {
    producto_id: "1",
    cantidad: 1,
    precio: 799,
  }
];

// --------------------------------------
// EJECUCIÓN
// --------------------------------------
export async function inicializarDBCompleta() {
  try {
    console.log("Creando categorías...");
    for (const c of categorias) {
      await setDoc(doc(collection(db, "categorias"), c.id), c);
    }

    console.log("Creando productos...");
    for (const p of productos) {
      await setDoc(doc(collection(db, "productos"), p.id), p);
    }

    console.log("Creando usuarios...");
    for (const u of usuarios) {
      await setDoc(doc(collection(db, "usuarios"), u.uid), u);
    }

    console.log("Creando perfiles...");
    for (const p of perfiles) {
      await setDoc(doc(db, `usuarios/${p.uid}/perfil`, "info"), p);
    }

    console.log("Creando carrito...");
    await setDoc(doc(collection(db, "carrito"), "user_demo"), carritoDemo);

    console.log("Creando items del carrito...");
    for (const item of carritoItemsDemo) {
      await setDoc(doc(db, `carrito/user_demo/items`, item.producto_id), item);
    }

    console.log("Creando órdenes...");
    for (const o of ordenes) {
      await setDoc(doc(collection(db, "ordenes"), o.id), o);
    }

    console.log("Creando items de orden...");
    for (const item of ordenItemsDemo) {
      await setDoc(doc(db, `ordenes/orden_demo/items`, item.producto_id), item);
    }

    alert("🔥 Base de datos COMPLETA creada con éxito");
  } catch (error) {
    console.error("❌ Error inicializando Firebase:", error);
    alert("Error inicializando la BD. Ver consola.");
  }
}
