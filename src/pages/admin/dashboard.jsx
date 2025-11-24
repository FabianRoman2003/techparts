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
        // ORDENES
        const snapOrdenes = await getDocs(collection(db, "ordenes"));
        const listaOrdenes = snapOrdenes.docs.map((d) => d.data());

        const ventasBs = listaOrdenes.reduce(
          (acc, o) => acc + (o.totalBs || 0),
          0
        );
        const ventasUsd = listaOrdenes.reduce(
          (acc, o) => acc + (o.totalUsd || 0),
          0
        );
        const pendientes = listaOrdenes.filter(
          (o) => o.estado === "pendiente"
        ).length;

        // PRODUCTOS
        const snapProd = await getDocs(collection(db, "productos"));
        const listaProd = snapProd.docs.map((d) => d.data());

        // USUARIOS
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
    <main className="container py-10 space-y-12 text-[#e6ecff]">
      {/* TITULO */}
      <header className="space-y-2">
        <h1 className="text-4xl font-extrabold text-[#3b82f6] drop-shadow-lg">
          Panel Administrativo
        </h1>
        <p className="text-sm text-[#a7b0c6]">
          Control general del sistema — estadísticas en tiempo real.
        </p>
      </header>

      {/* CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          icon="📦"
          title="Órdenes registradas"
          value={stats.ordenes}
          color="#3b82f6"
        />
        <StatCard
          icon="⏳"
          title="Órdenes pendientes"
          value={stats.pendientes}
          color="#7c5cff"
        />
        <StatCard
          icon="💰"
          title="Ventas totales (Bs)"
          value={`Bs ${stats.ventasBs}`}
          color="#19d3da"
        />
        <StatCard
          icon="💵"
          title="Ventas totales (USD)"
          value={`$ ${stats.ventasUsd}`}
          color="#34d399"
        />
        <StatCard
          icon="🛒"
          title="Productos publicados"
          value={stats.productos}
          color="#fb923c"
        />
        <StatCard
          icon="👤"
          title="Usuarios registrados"
          value={stats.usuarios}
          color="#ef4444"
        />
      </section>

      {/* ACCESOS RÁPIDOS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Accesos rápidos</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickLink to="/admin/ordenes" label="Gestionar órdenes" icon="📝" />
          <QuickLink
            to="/admin/productos"
            label="Gestionar productos"
            icon="🧩"
          />
          <QuickLink
            to="/admin/usuarios"
            label="Gestionar usuarios"
            icon="👥"
          />
          <QuickLink
            to="/admin/categorias"
            label="Categorías de productos"
            icon="📁"
          />
        </div>
      </section>
    </main>
  );
}

/* CARD */
function StatCard({ title, value, icon, color }) {
  return (
    <div className="glass soft-shadow p-5 rounded-2xl hover:-translate-y-1 transition-all">
      <div className="text-4xl mb-3" style={{ color }}>
        {icon}
      </div>
      <p className="text-sm text-[#a7b0c6]">{title}</p>
      <h3 className="text-3xl font-bold mt-1" style={{ color }}>
        {value}
      </h3>
    </div>
  );
}

/* LINK */
function QuickLink({ to, label, icon }) {
  return (
    <Link
      to={to}
      className="glass soft-shadow p-4 rounded-xl flex flex-col items-center gap-1 hover:bg-[#1a2238] transition-all text-center"
    >
      <span className="text-3xl">{icon}</span>
      <p className="font-semibold text-[#e6ecff]">{label}</p>
    </Link>
  );
}
