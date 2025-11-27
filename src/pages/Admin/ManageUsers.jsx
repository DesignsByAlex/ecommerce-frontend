import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { UserPlus, User, Trash2, Pencil, RefreshCw } from "lucide-react";
import { useAuth } from "../../context/useAuth";

function ConfirmModal({ open, title, message, onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{message}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-lg border">
            Cancelar
          </button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-red-600 text-white">
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}

function EditModal({ open, user, onClose, onSave }) {
  const [form, setForm] = useState({ name: "", email: "", role: "" });

  useEffect(() => {
    if (user) setForm({ name: user.name || "", email: user.email || "", role: user.role || "user" });
  }, [user]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6">
        <h3 className="text-lg font-semibold mb-2">Editar Usuario</h3>

        <div className="space-y-3">
          <label className="block">
            <div className="text-sm font-medium text-gray-700">Nombre</div>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            />
          </label>

          <label className="block">
            <div className="text-sm font-medium text-gray-700">Correo</div>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            />
          </label>

          <label className="block">
            <div className="text-sm font-medium text-gray-700">Rol</div>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            >
              <option value="user">Cliente</option>
              <option value="admin">Administrador</option>
            </select>
          </label>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border">Cancelar</button>
          <button
            onClick={() => onSave(form)}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editUser, setEditUser] = useState(null);
  const [editOpen, setEditOpen] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [targetDelete, setTargetDelete] = useState(null);

  const [toast, setToast] = useState(null);
  const { user: me } = useAuth();
  const navigate = useNavigate();

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      showToast("error", "Error cargando usuarios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const openEdit = (u) => {
    setEditUser(u);
    setEditOpen(true);
  };

  const handleSaveEdit = async (payload) => {
    try {
      const res = await api.put(`/users/${editUser.id}`, payload);
      showToast("success", "Usuario actualizado");
      setEditOpen(false);
      loadUsers();
    } catch (err) {
      showToast("error", err.response?.data?.error || "Error actualizando usuario");
    }
  };

  const handleDeleteClick = (u) => {
    // Prevención: no permitir borrar al propio admin
    if (me && u.id === me.id) {
      showToast("error", "No puedes eliminar tu propia cuenta desde aquí");
      return;
    }
    setTargetDelete(u);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await api.delete(`/users/${targetDelete.id}`);
      showToast("success", "Usuario eliminado");
      setConfirmOpen(false);
      setTargetDelete(null);
      loadUsers();
    } catch (err) {
      showToast("error", err.response?.data?.error || "Error eliminando usuario");
    }
  };

  const toggleRole = async (u) => {
    // Cambiar rol admin <-> user
    const newRole = u.role === "admin" ? "user" : "admin";

    // Prevención: si el admin intenta quitarse a sí mismo y es el último admin -> error
    if (me && u.id === me.id && newRole !== "admin") {
      showToast("error", "No puedes quitarte permisos de admin si eres el único administrador");
      return;
    }

    try {
      await api.put(`/users/${u.id}`, { role: newRole });
      showToast("success", `Rol actualizado a ${newRole}`);
      loadUsers();
    } catch (err) {
      showToast("error", err.response?.data?.error || "Error actualizando rol");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-10 px-4">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold">Gestión de Usuarios</h1>
            <p className="text-gray-600 mt-1">Administra cuentas: editar, cambiar rol y eliminar.</p>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/admin")} className="px-4 py-2 rounded-lg border bg-red-600 text-white">Volver</button>
            <button onClick={() => navigate("/admin/users/new")} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white">
              <UserPlus size={16} /> Nuevo Usuario
            </button>
            <button onClick={loadUsers} className="px-3 py-2 rounded-lg border bg-purple-600 text-white" title="Refrescar">
              <RefreshCw size={18} />
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-gray-600">Cargando usuarios...</p>
        ) : users.length === 0 ? (
          <p className="text-center text-gray-600">No hay usuarios registrados.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((u) => (
              <div key={u.id} className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-50 text-purple-600 rounded-full w-12 h-12 flex items-center justify-center">
                    <User size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{u.name}</div>
                    <div className="text-sm text-gray-600">{u.email}</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <span className={`px-3 py-1 rounded-full text-white text-sm ${u.role === "admin" ? "bg-purple-600" : "bg-purple-600"}`}>
                      {u.role}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(u)}
                      className="bg-blue-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-2"
                      title="Editar"
                    >
                      <Pencil size={14} /> Editar
                    </button>

                    <button
                      onClick={() => toggleRole(u)}
                      className="bg-yellow-500 text-white px-3 py-1.5 rounded-lg"
                      title="Cambiar rol"
                    >
                      {u.role === "admin" ? "Quitar admin" : "Hacer admin"}
                    </button>

                    <button
                      onClick={() => handleDeleteClick(u)}
                      className="bg-red-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-2"
                      title="Eliminar"
                    >
                      <Trash2 size={14} /> Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <EditModal
        open={editOpen}
        user={editUser}
        onClose={() => setEditOpen(false)}
        onSave={handleSaveEdit}
      />

      <ConfirmModal
        open={confirmOpen}
        title="Eliminar usuario"
        message={`¿Estás seguro que deseas eliminar a "${targetDelete?.name}"? Esta acción no se puede deshacer.`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
      />

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 p-4 rounded-md ${toast.type === "error" ? "bg-red-600 text-white" : "bg-green-600 text-white"}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
