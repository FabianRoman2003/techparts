import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

// 🧮 Función segura para convertir precios
function parsePrice(value) {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    return parseFloat(value.replace("$", "").trim());
  }
  return 0;
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("techparts-cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isOpen, setIsOpen] = useState(false);

  // Total de items
  const totalItems = cart.reduce((acc, p) => acc + p.qty, 0);

  // Total de precio (✔ soporta números o strings)
  const totalPrice = cart
    .reduce((acc, p) => acc + p.qty * parsePrice(p.price), 0)
    .toFixed(2);

  // Guardar en localStorage
  useEffect(() => {
    try {
      localStorage.setItem("techparts-cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Error guardando carrito:", error);
    }
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.title === product.title);
      if (exists) {
        return prev.map((p) =>
          p.title === product.title ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (title) => {
    setCart((prev) => prev.filter((p) => p.title !== title));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
