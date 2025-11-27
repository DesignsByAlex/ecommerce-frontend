import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const { cart, addToCart, setCart } = useCart();

  // Reducir cantidad
  const decrease = (item) => {
    if (item.quantity > 1) {
      setCart((prev) =>
        prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity - 1 } : p
        )
      );
    }
  };

  // Aumentar cantidad
  const increase = (item) => {
    if (item.quantity < item.stock) {
      setCart((prev) =>
        prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      );
    }
  };

  // Eliminar producto
  const removeItem = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  // Total del carrito
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-24 w-full">
        <h1 className="text-3xl font-bold mb-8">🛒 Mi carrito</h1>

        {cart.length === 0 ? (
          <p className="text-gray-600 text-lg">
            Tu carrito está vacío… agrega productos para continuar.
          </p>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-xl shadow flex gap-6 items-center"
              >
                {/* IMG */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-lg"
                />

                {/* INFO */}
                <div className="flex-1">
                  <h2 className="text-xl font-semibold">{item.name}</h2>
                  <p className="text-gray-600">
                    Precio: ${item.price.toLocaleString()}
                  </p>
                  <p className="text-gray-600">
                    Stock: {item.stock}
                  </p>

                  {/* CONTROLES */}
                  <div className="flex items-center gap-4 mt-4">
                    <button
                      onClick={() => decrease(item)}
                      className="px-3 py-1 bg-gray-300 rounded-lg font-bold"
                    >
                      -
                    </button>

                    <span className="text-lg font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increase(item)}
                      className="px-3 py-1 bg-gray-300 rounded-lg font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* ELIMINAR */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-600 text-xl font-bold hover:text-red-800"
                >
                  ❌
                </button>
              </div>
            ))}

            {/* TOTAL */}
            <div className="bg-white rounded-xl p-6 shadow flex justify-between items-center">
              <h2 className="text-2xl font-bold">Total:</h2>
              <p className="text-2xl font-bold text-green-600">
                ${total.toLocaleString()}
              </p>
            </div>

            <button
              onClick={() => window.location.href = "https://ui.pse.com.co/ui/"}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-semibold mt-4"
            >
              Finalizar compra
            </button>

          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
