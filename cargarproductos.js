// ========================================
// 🔥 Script: Insertar SSD (categoria_id = "ssd")
// ========================================

import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAnUCBo9C3d_C6ZbWbZBKCmxqrabSXu--Q",
  authDomain: "techparts-9eed3.firebaseapp.com",
  projectId: "techparts-9eed3",
  storageBucket: "techparts-9eed3.firebasestorage.app",
  messagingSenderId: "159906135132",
  appId: "1:159906135132:web:907b8e8b9328ec9e54fa99",
  measurementId: "G-EC8TRXJ2DL",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const TC = 9.90;

// ========================================
// 📦 LISTA DE SSD (SATA, NVMe Gen3/Gen4/Gen5)
// ========================================
const ssdList = [

/* ============================================================
   🔵 SATA SSD — modelos premium que siguen valiendo la pena
   ============================================================ */

{
  categoria_id: "ssd",
  titulo: "Samsung 870 EVO 500GB SATA III",
  marca: "Samsung",
  precioUsd: 55,
  precioBs: Math.round(55 * TC),
  stock: 20,
  imagen: "https://samsung.com/870evo.png",
  descripcion:
    "El SSD SATA más confiable del mercado. Velocidades estables, ideal para laptops y PCs antiguas. Mejorará 3–5x el rendimiento frente a un disco duro tradicional."
},

{
  categoria_id: "ssd",
  titulo: "Crucial MX500 1TB SATA III",
  marca: "Crucial",
  precioUsd: 70,
  precioBs: Math.round(70 * TC),
  stock: 18,
  imagen: "https://crucial.com/mx500.png",
  descripcion:
    "Uno de los SSD SATA más vendidos en el mundo. Excelente durabilidad y rendimiento. Perfecto para almacenamiento principal o secundario."
},

/* ============================================================
   🟩 NVMe Gen3 — calidad/precio excelente
   ============================================================ */

{
  categoria_id: "ssd",
  titulo: "Kingston NV2 500GB NVMe Gen3",
  marca: "Kingston",
  precioUsd: 38,
  precioBs: Math.round(38 * TC),
  stock: 30,
  imagen: "https://kingston.com/nv2-ssd.png",
  descripcion:
    "Ideal para laptops y PCs de gama media. Velocidades de lectura de 3500MB/s. Excelente relación precio/rendimiento."
},

{
  categoria_id: "ssd",
  titulo: "WD Blue SN570 1TB NVMe Gen3",
  marca: "Western Digital",
  precioUsd: 55,
  precioBs: Math.round(55 * TC),
  stock: 22,
  imagen: "https://wd.com/sn570.png",
  descripcion:
    "Uno de los mejores NVMe Gen3. Alto rendimiento en gaming, diseño y productividad. Muy recomendado para Ryzen 3/5/7 y Core i3/i5/i7."
},

{
  categoria_id: "ssd",
  titulo: "Crucial P3 1TB NVMe Gen3",
  marca: "Crucial",
  precioUsd: 50,
  precioBs: Math.round(50 * TC),
  stock: 26,
  imagen: "https://crucial.com/p3.png",
  descripcion:
    "Perfecto para mejorar cualquier PC moderna. Velocidades sólidas y gran durabilidad."
},

/* ============================================================
   🟦 NVMe Gen4 — gaming & productividad 4K
   ============================================================ */

{
  categoria_id: "ssd",
  titulo: "Samsung 980 PRO 1TB NVMe Gen4",
  marca: "Samsung",
  precioUsd: 90,
  precioBs: Math.round(90 * TC),
  stock: 14,
  imagen: "https://samsung.com/980pro.png",
  descripcion:
    "Ideal para gaming de alto rendimiento y edición 4K. Compatible con PS5. Velocidades de hasta 7000MB/s."
},

{
  categoria_id: "ssd",
  titulo: "WD Black SN850X 1TB NVMe Gen4",
  marca: "Western Digital",
  precioUsd: 115,
  precioBs: Math.round(115 * TC),
  stock: 12,
  imagen: "https://wd.com/sn850x.png",
  descripcion:
    "Uno de los SSD más rápidos del mercado. Perfecto para procesadores Ryzen 7000 y Intel serie K. Carga juegos AAA en segundos."
},

{
  categoria_id: "ssd",
  titulo: "Crucial P5 Plus 1TB NVMe Gen4",
  marca: "Crucial",
  precioUsd: 95,
  precioBs: Math.round(95 * TC),
  stock: 16,
  imagen: "https://crucial.com/p5plus.png",
  descripcion:
    "Rendimiento sólido en productividad, gaming y transferencia de archivos grandes."
},

{
  categoria_id: "ssd",
  titulo: "Corsair MP600 PRO LPX 1TB NVMe Gen4 (PS5 compatible)",
  marca: "Corsair",
  precioUsd: 110,
  precioBs: Math.round(110 * TC),
  stock: 10,
  imagen: "https://corsair.com/mp600pro.png",
  descripcion:
    "Diseñado especialmente para PS5 y PCs de gama alta. Disipador térmico incluido."
},

{
  categoria_id: "ssd",
  titulo: "XPG S70 Blade 1TB NVMe Gen4",
  marca: "XPG",
  precioUsd: 100,
  precioBs: Math.round(100 * TC),
  stock: 14,
  imagen: "https://adata.com/xpg-s70.png",
  descripcion:
    "Velocidades de 7400MB/s. Ideal para creadores, gamers y estaciones de trabajo."
},

/* ============================================================
   🔥 NVMe Gen5 — gama entusiasta (lo más rápido del mercado)
   ============================================================ */

{
  categoria_id: "ssd",
  titulo: "Corsair MP700 1TB NVMe Gen5",
  marca: "Corsair",
  precioUsd: 170,
  precioBs: Math.round(170 * TC),
  stock: 8,
  imagen: "https://corsair.com/mp700.png",
  descripcion:
    "Velocidades absurdas de hasta 10,000 MB/s. Perfecto para placas madre Z790 o X670. Necesita buen airflow."
},

{
  categoria_id: "ssd",
  titulo: "Sabrent Rocket 5 1TB NVMe Gen5",
  marca: "Sabrent",
  precioUsd: 160,
  precioBs: Math.round(160 * TC),
  stock: 6,
  imagen: "https://sabrent.com/rocket5.png",
  descripcion:
    "SSD de gama entusiasta con rendimiento extremo para profesionales que manejan archivos enormes, IA o edición 8K."
},

{
  categoria_id: "ssd",
  titulo: "Crucial T700 1TB NVMe Gen5",
  marca: "Crucial",
  precioUsd: 180,
  precioBs: Math.round(180 * TC),
  stock: 5,
  imagen: "https://crucial.com/t700.png",
  descripcion:
    "Uno de los SSD más rápidos del planeta. Recomendado solo para usuarios con motherboard compatible PCIe 5.0."
},

];

// ================================
// 🚀 INSERTAR TODOS LOS SSD
// ================================
async function run() {
  console.log("🚀 Insertando SSD...");

  for (const s of ssdList) {
    await addDoc(collection(db, "productos"), s);
    console.log("✔ Insertado:", s.titulo);
  }

  console.log("\n🎉 ¡Todos los SSD fueron insertados correctamente!");
  process.exit(0);
}

run();
