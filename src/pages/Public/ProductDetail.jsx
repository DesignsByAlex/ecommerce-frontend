import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useCart } from "../../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error al cargar producto", err);
      }
    };

    load();
  }, [id]);

  if (!product) return <p>Cargando...</p>;

  // Limitar cantidad según el stock
  const increase = () => {
    if (quantity < product.stock) setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleAdd = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Imagen */}
        <div className="bg-white rounded-xl p-10 shadow">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>

        {/* Información */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

          <p className="text-gray-700 mb-4">{product.description}</p>

          <p className="text-blue-600 font-bold text-3xl mb-6">
            ${Number(product.price).toLocaleString()}
          </p>

          <p className="text-gray-600 mb-4">
            Stock disponible:{" "}
            <span className="font-bold">{product.stock}</span>
          </p>

          {/* Cantidad */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={decrease}
              className="px-3 py-2 bg-gray-300 rounded-lg font-bold"
            >
              -
            </button>

            <span className="text-xl">{quantity}</span>

            <button
              onClick={increase}
              className="px-3 py-2 bg-gray-300 rounded-lg font-bold"
            >
              +
            </button>
          </div>

          {/* Botón agregar */}
          <button
            onClick={handleAdd}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg"
          >
            Agregar al carrito
          </button>

          {/* Botón volver */}
          <Link
            to="/products"
            className="w-full mt-4 block bg-red-600 text-white hover:bg-gray-400 py-3 rounded-xl text-center text-lg"
          >
            ← Volver a productos
          </Link>

        </div>
      </div>

      <Footer />
    </div>
  );
}
