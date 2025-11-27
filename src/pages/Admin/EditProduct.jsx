import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import { ArrowLeft, Save } from "lucide-react";

export default function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    image: "",
  });

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setForm(res.data);
      } catch (error) {
        console.error("Error cargando producto:", error);
      }
    };
    loadProduct();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/products/${id}`, form);
      navigate("/admin/products");
    } catch (error) {
      console.error("Error al editar producto:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-10 px-4 animate-fadeInUp">
      <div className="container mx-auto">

        <button
          onClick={() => navigate("/admin/products")}
          className="flex items-center gap-2 text-white bg-red-600 px-4 py-2 mb-6 rounded-xl shadow hover:shadow-md border border-gray-200 transition"
        >
          <ArrowLeft size={20} /> Volver
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Editar Producto
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8 max-w-xl mx-auto"
        >
          <label className="block mb-4">
            <span className="font-semibold text-gray-700">Nombre:</span>
            <input
              name="name"
              type="text"
              value={form.name}
              className="mt-1 w-full border-gray-300 rounded-xl shadow px-3 py-2"
              onChange={handleChange}
              required
            />
          </label>

          <label className="block mb-4">
            <span className="font-semibold text-gray-700">Precio:</span>
            <input
              name="price"
              type="number"
              value={form.price}
              className="mt-1 w-full border-gray-300 rounded-xl shadow px-3 py-2"
              onChange={handleChange}
              required
            />
          </label>

          <label className="block mb-4">
            <span className="font-semibold text-gray-700">Stock:</span>
            <input
              name="stock"
              type="number"
              value={form.stock}
              className="mt-1 w-full border-gray-300 rounded-xl shadow px-3 py-2"
              onChange={handleChange}
              required
            />
          </label>

          <label className="block mb-6">
            <span className="font-semibold text-gray-700">Imagen (URL):</span>
            <input
              name="image"
              type="text"
              value={form.image}
              className="mt-1 w-full border-gray-300 rounded-xl shadow px-3 py-2"
              onChange={handleChange}
            />
          </label>

          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl w-full justify-center text-lg font-semibold shadow hover:bg-green-700 transition"
          >
            <Save size={20} /> Guardar cambios
          </button>
        </form>
      </div>
    </div>
  );
}
