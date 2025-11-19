export default function Footer() {
  const brands = ["/nvidia.png", "/amd.png", "/intel.png", "/corsair.png", "/asus.png"];

  return (
    <footer className="mt-20 py-10 text-center border-t border-[#151a2b] glass soft-shadow">
      <div className="flex justify-center gap-8 flex-wrap mb-6">
        {brands.map((b, i) => (
          <img key={i} src={b} alt="marca" className="h-8 opacity-70 hover:opacity-100 transition-opacity" />
        ))}
      </div>
      <p className="text-[#a7b0c6] text-sm">
        © 2025 TechParts — Tu tienda gamer de confianza
      </p>
    </footer>
  );
}
