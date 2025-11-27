import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Cantidad total en el carrito
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#ffe600] shadow-lg z-50">
      <div className="container py-4 flex justify-between items-center">

        {/* LOGO */}
        <div
          onClick={() => navigate("/")}
          className="cursor-pointer flex items-center gap-2"
        >
          <h1 className="text-2xl font-extrabold text-gray-900">🛍️ Ecommerce</h1>
        </div>

        {/* ENLACES */}
        {user ? (
          <div className="flex items-center gap-6">

            {/* LINKS ADMIN */}
            {user.role === "admin" ? (
              <>
                <button onClick={() => navigate("/admin")} className="nav-btn">
                  Panel Admin
                </button>
                <button onClick={() => navigate("/admin/products")} className="nav-btn">
                  Productos
                </button>
                <button onClick={() => navigate("/admin/users")} className="nav-btn">
                  Usuarios
                </button>
              </>
            ) : (
              <>
                <button onClick={() => navigate("/")} className="nav-btn">
                  Inicio
                </button>

                {/* ICONO DEL CARRITO */}
                <div
                  onClick={() => navigate("/cart")}
                  className="relative cursor-pointer"
                >
                  <span className="text-2xl">🛒</span>

                  {/* BADGE DEL CONTADOR */}
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {totalItems}
                    </span>
                  )}
                </div>
              </>
            )}

            {/* CORREO Y ROL */}
            <span className="text-sm text-gray-700 border-l border-gray-400 pl-4 font-medium">
              {user.email} ({user.role})
            </span>

            {/* CERRAR SESIÓN */}
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition transform hover:scale-105"
          >
            Iniciar sesión
          </button>
        )}
      </div>
    </nav>
  );
}
