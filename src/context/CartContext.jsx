import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./useAuth"; // ⬅ IMPORTANTE

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth(); // Obtener usuario actual
  const [cart, setCart] = useState([]);

  // Obtiene la clave de carrito según el usuario
  const getCartKey = () => {
    if (!user) return null;
    return `cart_${user.id}`;
  };

  // Cargar carrito cuando cambia el usuario
  useEffect(() => {
    if (!user) {
      setCart([]); // si no hay usuario, carrito vacío
      return;
    }

    const cartKey = getCartKey();
    const saved = localStorage.getItem(cartKey);

    setCart(saved ? JSON.parse(saved) : []);
  }, [user]);

  // Guardar carrito SOLO si hay usuario
  useEffect(() => {
    if (!user) return;

    const cartKey = getCartKey();
    localStorage.setItem(cartKey, JSON.stringify(cart));
  }, [cart, user]);

  // Agregar producto
  const addToCart = (product, quantity) => {
    if (!user) return; // Seguridad

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        const newQty = existing.quantity + quantity;
        if (newQty > product.stock) return prev;

        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: newQty } : item
        );
      }

      return [...prev, { ...product, quantity }];
    });
  };

  // Eliminar
  const removeFromCart = (productId) => {
    if (!user) return;
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  // Actualizar cantidad
  const updateQuantity = (productId, newQuantity) => {
    if (!user) return;

    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, Math.min(newQuantity, item.stock)) }
          : item
      )
    );
  };

  // Vaciar
  const clearCart = () => {
    if (!user) return;
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        setCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
