import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, Users } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      {/* Navbar */}
      <Navbar />

      {/* Contenido principal */}
      <main className="flex-grow max-w-7xl mx-auto px-6 py-24 text-center">
        {/* Título */}
        <div className="mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Panel de Administración
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Administra los productos y usuarios de tu ecommerce con estilo, rapidez y control total.
          </p>
        </div>

        {/* Tarjetas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-14 justify-items-center">
          {/* Tarjeta Productos */}
          <div className="bg-white/70 backdrop-blur-lg border border-blue-100 rounded-3xl shadow-xl hover:shadow-2xl w-full max-w-md transform hover:-translate-y-2 transition-all duration-300 p-10">
            <div className="flex flex-col items-center">
              <div className="bg-blue-100 text-blue-700 rounded-full p-5 mb-6 shadow-inner">
                <ShoppingBag size={48} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Gestión de Productos</h2>
              <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                Crea, edita o elimina productos del catálogo con facilidad y precisión.
              </p>
              <button
                onClick={() => navigate("/admin/products")}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all"
              >
                Ir a Productos
              </button>
            </div>
          </div>

          {/* Tarjeta Usuarios */}
          <div className="bg-white/70 backdrop-blur-lg border border-purple-100 rounded-3xl shadow-xl hover:shadow-2xl w-full max-w-md transform hover:-translate-y-2 transition-all duration-300 p-10">
            <div className="flex flex-col items-center">
              <div className="bg-purple-100 text-purple-700 rounded-full p-5 mb-6 shadow-inner">
                <Users size={48} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Gestión de Usuarios</h2>
              <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                Administra las cuentas de tus clientes y otros administradores con facilidad.
              </p>
              <button
                onClick={() => navigate("/admin/users")}
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all"
              >
                Ir a Usuarios
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
