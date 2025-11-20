// src/pages/admin/dashboard.jsx
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    ordenes: 0,
    ventasBs: 0,
    ventasUsd: 0,
    productos: 0,
    usuarios: 0,
    pendientes: 0,
  });

  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargarDatos() {
      try {
        // 🟦 ORDENES
        const snapOrdenes = await getDocs(collection(db, "ordenes"));
        const listaOrdenes = snapOrdenes.docs.map((d) => d.data());

        const ventasBs = listaOrdenes.reduce((acc, o) => acc + (o.totalBs || 0), 0);
        const ventasUsd = listaOrdenes.reduce((acc, o) => acc + (o.totalUsd || 0), 0);
        const pendientes = listaOrdenes.filter((o) => o.estado === "pendiente").length;

        // 🟩 PRODUCTOS
        const snapProd = await getDocs(collection(db, "productos"));
        const listaProd = snapProd.docs.map((d) => d.data());

        // 🟦 USUARIOS
        const snapUsers = await getDocs(collection(db, "usuarios"));

        setStats({
          ordenes: listaOrdenes.length,
          ventasBs,
          ventasUsd,
          productos: listaProd.length,
          usuarios: snapUsers.size,
          pendientes,
        });

      } catch (error) {
        console.error("❌ Error cargando dashboard:", error);
      } finally {
        setCargando(false);
      }
    }

    cargarDatos();
  }, []);

  if (cargando) {
    return (
      <p className="text-center text-[#a7b0c6] py-10">
        Cargando panel administrativo...
      </p>
    );
  }

  return (
    <main className="container py-10 space-y-10 text-[#e6ecff]">

      <h1 className="text-3xl font-bold text-[#3b82f6]">
        Dashboard Administrativo
      </h1>
      <p className="text-sm text-[#a7b0c6]">
        Bienvenido al panel de gestión profesional de TechParts.
      </p>

      {/* 🔷 CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        <Card
          title="Órdenes registradas"
          value={stats.ordenes}
          color="#3b82f6"
        />

        <Card
          title="Órdenes pendientes"
          value={stats.pendientes}
          color="#7c5cff"
        />

        <Card
          title="Ventas totales (Bs)"
          value={`Bs ${stats.ventasBs}`}
          color="#19d3da"
        />

        <Card
          title="Ventas totales (USD)"
          value={`$ ${stats.ventasUsd}`}
          color="#34d399"
        />

        <Card
          title="Productos publicados"
          value={stats.productos}
          color="#fb923c"
        />

        <Card
          title="Usuarios registrados"
          value={stats.usuarios}
          color="#ef4444"
        />

      </section>

      {/* 🔶 ACCESOS RÁPIDOS */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Accesos rápidos</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          <QuickLink to="/admin/ordenes" label="Gestionar órdenes" />
          <QuickLink to="/admin/productos" label="Gestionar productos" />
          <QuickLink to="/admin/usuarios" label="Gestionar usuarios" />
          <QuickLink to="/admin/categorias" label="Gestionar categorías" />

        </div>
      </section>

      {/* 📊 GRÁFICOS SIMPLES (SIN LIBRERÍAS) */}
      <section className="glass soft-shadow p-6 rounded-2xl">
        <h2 className="text-xl font-semibold mb-4">Actividad general</h2>

        <p className="text-[#a7b0c6] text-sm">
          *Aquí luego podremos agregar gráficos reales de ventas y actividad usando Recharts.*
        </p>

        <div className="mt-4 h-40 bg-[#151a2b] rounded-lg flex items-center justify-center text-[#3b82f6]">
          📊 Gráfica de ventas (próximamente)
        </div>
      </section>

    </main>
  );
}

/* 🔵 CARD COMPONENT */
function Card({ title, value, color }) {
  return (
    <div className="glass soft-shadow p-5 rounded-2xl">
      <p className="text-sm text-[#a7b0c6]">{title}</p>
      <h3 className="text-3xl font-bold mt-2" style={{ color }}>
        {value}
      </h3>
    </div>
  );
}

/* 🟡 ACCESO RÁPIDO COMPONENT */
function QuickLink({ to, label }) {
  return (
    <Link
      to={to}
      className="glass soft-shadow p-4 rounded-xl flex items-center justify-center hover:bg-[#1a2238] transition"
    >
      <p className="font-semibold text-[#e6ecff]">{label}</p>
    </Link>
  );
}
