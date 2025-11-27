import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { ArrowLeft, Plus, Pencil, Trash } from "lucide-react";

export default function ManageProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Products
  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;

    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-10 px-4 animate-fadeInUp">

      {/* Header Bar */}
      <div className="container mx-auto mb-6 flex items-center gap-4">
        <button
          onClick={() => navigate("/admin")}
          className="flex items-center gap-2 text-white bg-red-600 px-4 py-2 rounded-xl shadow hover:shadow-md border border-gray-200 transition"
        >
          <ArrowLeft size={20} /> Volver
        </button>

        <h1 className="text-3xl font-bold text-gray-900">
          Gestión de Productos
        </h1>
      </div>

      {/* Add Product Button */}
      <div className="container mx-auto mb-8 flex justify-end">
        <button
          onClick={() => navigate("/admin/products/new")}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-xl shadow hover:bg-blue-700 transition transform hover:scale-105"
        >
          <Plus size={20} /> Nuevo Producto
        </button>
      </div>

      {/* PRODUCT GRID */}
      <div className="container mx-auto">
        {loading ? (
          <p className="text-center text-lg text-gray-600">Cargando productos...</p>
        ) : products.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">
            No hay productos registrados.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-200 p-5 transition transform hover:-translate-y-1"
              >
                {/* Imagen del producto */}
                <div className="w-full h-40 bg-gray-200 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-500">Sin imagen</span>
                  )}
                </div>

                {/* Nombre */}
                <h2 className="text-xl font-semibold text-gray-900">{p.name}</h2>

                {/* Precio */}
                <p className="text-lg text-blue-600 font-bold mt-1">
                  ${p.price.toLocaleString()}
                </p>

                {/* Stock */}
                <p className="text-gray-600 text-sm mt-1">
                  Stock: <span className="font-semibold">{p.stock}</span>
                </p>

                {/* ACTION BUTTONS */}
                <div className="flex justify-between mt-5">
                  <button
                    onClick={() => navigate(`/admin/products/edit/${p.id}`)}
                    className="flex items-center gap-1 text-white bg-blue-600 px-3 py-1.5 rounded-lg shadow hover:bg-green-700 transition"
                  >
                    <Pencil size={18} /> Editar
                  </button>

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="flex items-center gap-1 text-white bg-red-600 px-3 py-1.5 rounded-lg shadow hover:bg-red-700 transition"
                  >
                    <Trash size={18} /> Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
