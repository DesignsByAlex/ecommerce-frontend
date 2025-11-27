import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* NAV */}
      <Navbar />

      {/* HERO */}
      <section className="pt-28 pb-20 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          {/* Texto */}
          <div>
            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              Compra fácil, rápida y segura
            </h1>

            <p className="text-gray-600 text-lg mb-8">
              Encuentra miles de productos al mejor precio. Envíos rápidos y compra protegida.
            </p>

            {/* BOTÓN — YA FUNCIONA */}
            <button
              onClick={() => navigate("/products")}
              className="bg-[#3483fa] hover:bg-blue-700 text-white px-10 py-4 rounded-lg shadow-md font-semibold transition-all text-lg"
            >
              Explorar productos
            </button>
          </div>

          {/* Imagen */}
          <div className="flex justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
              alt="shopping cart"
              className="w-80 drop-shadow-lg animate-fade"
            />
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="py-14 bg-[#f5f6f7]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* CARD 1 */}
          <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg transition-all">
            <h3 className="text-xl font-semibold mb-2">🚚 Envíos rápidos</h3>
            <p className="text-gray-600">Recibe tus compras en tiempo récord.</p>
          </div>

          {/* CARD 2 */}
          <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg transition-all">
            <h3 className="text-xl font-semibold mb-2">🔒 Compra protegida</h3>
            <p className="text-gray-600">Pagos seguros y monitoreados.</p>
          </div>

          {/* CARD 3 */}
          <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg transition-all">
            <h3 className="text-xl font-semibold mb-2">⭐ Productos garantizados</h3>
            <p className="text-gray-600">Calidad y satisfacción.</p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
