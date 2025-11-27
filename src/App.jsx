import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider";
import { useAuth } from "./context/useAuth";

import { CartProvider } from "./context/CartContext";

import Home from "./pages/Public/Home";
import Login from "./pages/Public/Login";
import Register from "./pages/Public/Register";

import Dashboard from "./pages/Admin/Dashboard";
import ManageProducts from "./pages/Admin/ManageProducts";
import ManageUsers from "./pages/Admin/ManageUsers";

import NewUser from "./pages/Admin/NewUser";
import CreateProduct from "./pages/Admin/CreateProduct";
import EditProduct from "./pages/Admin/EditProduct";
import Products from "./pages/Public/Products";
import ProductDetail from "./pages/Public/ProductDetail";

import Cart from "./pages/Public/Cart";

function PrivateRoute({ children, roles }) {
  const { user } = useAuth();

  // No hay usuario → login
  if (!user) return <Navigate to="/login" replace />;

  // Usuario sin permisos → home
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;

  return children;
}

function App() {
  return (
    <AuthProvider>     {/* Primero el AuthProvider */}
      <CartProvider>   {/* Luego el CartProvider */}
        <Router>
          <Routes>

            {/* Vistas públicas */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Vistas admin */}
            <Route
              path="/admin"
              element={
                <PrivateRoute roles={["admin"]}>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/products"
              element={
                <PrivateRoute roles={["admin"]}>
                  <ManageProducts />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <PrivateRoute roles={["admin"]}>
                  <ManageUsers />
                </PrivateRoute>
              }
            />

            <Route 
              path="/admin/users/new" 
              element={
                <PrivateRoute adminOnly={true}>
                  <NewUser />
                </PrivateRoute>} />

            <Route
              path="/admin/products/new"
              element={
                <PrivateRoute roles={["admin"]}>
                  <CreateProduct />
                </PrivateRoute>
              }
            />

            <Route
              path="/admin/products/edit/:id"
              element={
                <PrivateRoute roles={["admin"]}>
                  <EditProduct />
                </PrivateRoute>
              }
            />

            {/* Redirección 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
