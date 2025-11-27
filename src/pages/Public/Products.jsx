import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await api.get("/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error al cargar productos", error);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />

      <main className="max-w-6xl mx-auto px-10 py-20">
        <h1 className="text-3xl font-bold mb-10">Nuestros productos</h1>

        {products.length === 0 ? (
          <p className="text-gray-600 text-lg">No hay productos disponibles.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100"
              >
                {/* Imagen */}
                <div className="w-full h-56 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-500">Sin imagen</span>
                  )}
                </div>

                {/* Nombre */}
                <h2 className="text-xl font-semibold mt-4">{product.name}</h2>

                {/* Precio */}
                <p className="text-blue-600 font-bold text-lg mt-1">
                  ${Number(product.price).toLocaleString()}
                </p>

                {/* Botón */}
                <Link
                    to={`/products/${product.id}`}
                    className="w-full mt-4 block bg-blue-600 text-white py-2 rounded-lg text-center hover:bg-blue-700 transition"
                >
                    Ver producto
                </Link>

              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
