// src/components/layout.jsx
import Header from "./header";
import CartPanel from "./cartpanel";
import Footer from "./footer";

export default function Layout({ children }) {
  return (
    <div className="bg-[#0b0d12] text-[#e6ecff] min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {children}
      </main>

      <CartPanel />
      <Footer />
    </div>
  );
}
