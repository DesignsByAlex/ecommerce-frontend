import { useAuth } from "../context/useAuth";

export default function Footer() {
  const { user } = useAuth();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-300 mt-20">
      <div className="container py-16 grid md:grid-cols-3 gap-12">

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">🛍️ Ecommerce</h2>
          <p className="text-gray-600 text-lg">
            {user?.email ? `Bienvenido ${user.email}.` : "Explora y compra fácil."}
          </p>
        </div>

        <div>
          <h3 className="footer-title">Enlaces</h3>
          <ul className="space-y-3 text-gray-600">
            <li><a href="/" className="footer-link">Inicio</a></li>
            <li><a href="/login" className="footer-link">Iniciar sesión</a></li>
            <li><a href="/register" className="footer-link">Registrarse</a></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-title">Ayuda</h3>
          <ul className="space-y-3 text-gray-600">
            <li><a href="#" className="footer-link">Contacto</a></li>
            <li><a href="#" className="footer-link">Términos y condiciones</a></li>
            <li><a href="#" className="footer-link">Privacidad</a></li>
          </ul>
        </div>
      </div>

      <div className="text-center py-4 bg-gray-100 text-gray-600 text-sm">
        © {year} Ecommerce — Todos los derechos reservados.
      </div>
    </footer>
  );
}
