export default function Features() {
  const items = [
    { icon: "🚚", text: "Envío rápido", desc: "24–48 h en todo el país." },
    { icon: "💬", text: "Soporte experto", desc: "Asesoría personalizada." },
    { icon: "💳", text: "Pagos seguros", desc: "Protección certificada." },
    { icon: "🛡️", text: "Garantía oficial", desc: "Productos con respaldo." }
  ];

  return (
    <section className="glass soft-shadow p-8 rounded-2xl grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center reveal">
      {items.map((f, i) => (
        <div key={i}>
          <span className="text-3xl">{f.icon}</span>
          <h4 className="font-semibold mt-2">{f.text}</h4>
          <p className="text-[#a7b0c6] text-sm">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}
