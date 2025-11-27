import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { ArrowLeft, UserPlus } from "lucide-react";

export default function NewUser() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await api.post("/auth/register", form);
      setSuccess("Usuario creado correctamente");
      setTimeout(() => navigate("/admin/users"), 1200);
    } catch (err) {
      setError(err.response?.data?.error || "Error creando usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-md">
        
        {/* TITULO */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <UserPlus size={22} />
            Nuevo Usuario
          </h1>

          <button
            onClick={() => navigate("/admin/users")}
            className="flex items-center gap-2 bg-red-600 text-white px-3 py-2 rounded-lg"
          >
            <ArrowLeft size={16} />
            Volver
          </button>
        </div>

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-gray-700">Nombre</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-lg"
              required
            />
          </label>

          <label className="block">
            <span className="text-gray-700">Correo</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-lg"
              required
            />
          </label>

          <label className="block">
            <span className="text-gray-700">Contraseña</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-lg"
              required
            />
          </label>

          <label className="block">
            <span className="text-gray-700">Rol</span>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border rounded-lg"
            >
              <option value="user">Cliente</option>
              <option value="admin">Administrador</option>
            </select>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold"
          >
            {loading ? "Creando..." : "Crear Usuario"}
          </button>
        </form>

        {/* MENSAJES */}
        {error && <p className="mt-4 text-red-600">{error}</p>}
        {success && <p className="mt-4 text-green-600">{success}</p>}
      </div>
    </div>
  );
}
