export default function Footer() {
  const brands = [
    "https://logos-world.net/wp-content/uploads/2020/11/Nvidia-Symbol.jpg",
    "https://cdn.thefpsreview.com/wp-content/uploads/2020/10/amd-logo-ruby-red.jpg",
    "https://cdn.thefpsreview.com/wp-content/uploads/2020/04/intel-logo-blue-glitter-box-1024x576.jpg",
    "https://cwsmgmt.corsair.com/press/CORSAIRLogo2020_stack_K.png",
    "https://images.steamusercontent.com/ugc/1002557701827770568/5065A15BD82BCFBCDA57ADBDEAA84B10E49B5398/?imw=637&imh=358&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true",
  ];

  const links = [
    { name: "Catálogo", to: "/catalogo" },
    { name: "CPUs", to: "/catalogo?cat=cpu" },
    { name: "GPUs", to: "/catalogo?cat=gpu" },
    { name: "RAM", to: "/catalogo?cat=ram" },
    { name: "SSD", to: "/catalogo?cat=ssd" },
  ];

  return (
    <footer className="mt-20 pt-12 pb-8 px-4 text-center border-t border-[#151a2b] glass soft-shadow">
      
      {/* ===================== MARCAS ===================== */}
      <div className="flex justify-center gap-10 flex-wrap mb-10">
        {brands.map((b, i) => (
          <img
            key={i}
            src={b}
            alt="marca"
            className="h-20 opacity-60 hover:opacity-100 transition-all drop-shadow" 
          />
        ))}
      </div>

      {/* ===================== ENLACES ===================== */}
      <div className="flex justify-center gap-8 flex-wrap mb-6">
        {links.map((l, i) => (
          <a
            key={i}
            href={l.to}
            className="text-[#a7b0c6] hover:text-[#3b82f6] transition-all text-sm font-medium"
          >
            {l.name}
          </a>
        ))}
      </div>

      {/* ===================== REDES SOCIALES ===================== */}
      <div className="flex justify-center gap-6 mb-6">
        <a
          href="#"
          className="text-[#a7b0c6] text-xl hover:text-[#3b82f6] transition-all"
        >
          <i className="fa-brands fa-facebook"></i>
        </a>
        <a
          href="#"
          className="text-[#a7b0c6] text-xl hover:text-[#19d3da] transition-all"
        >
          <i className="fa-brands fa-instagram"></i>
        </a>
        <a
          href="#"
          className="text-[#a7b0c6] text-xl hover:text-[#f97316] transition-all"
        >
          <i className="fa-brands fa-tiktok"></i>
        </a>
      </div>

      {/* ===================== COPYRIGHT ===================== */}
      <p className="text-[#a7b0c6] text-xs">
        © {new Date().getFullYear()} <span className="text-[#e6ecff] font-semibold">TechParts Bolivia</span>
        {" — "}
        Componentes originales y garantía real.
      </p>

      <p className="text-[#19d3da] text-xs mt-1">
        Atención al cliente: <b>+591 60714312</b>
      </p>  
    </footer>
  );
}
