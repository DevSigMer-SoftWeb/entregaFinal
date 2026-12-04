import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, ShieldCheck, LogOut, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCarrito } from "../context/CarritoContext";

export default function Navbar({ onOpenCart }) {
  const { user, isAdmin, logout } = useAuth();
  const { totalItems } = useCarrito();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Error al cerrar sesión:", err);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="text-xl font-bold text-indigo-600 tracking-tight">
          TiendaReact
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            to="/"
            className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition"
          >
            Catálogo
          </Link>

          {isAdmin && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin</span>
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden md:inline text-xs text-gray-500 truncate max-w-[160px]">
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-red-600 transition"
                title="Cerrar sesión"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Salir</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-indigo-600 transition"
            >
              <LogIn className="w-4 h-4" />
              <span>Ingresar</span>
            </Link>
          )}

          <button
            onClick={onOpenCart}
            aria-label="Abrir carrito"
            className="relative inline-flex items-center justify-center p-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-white text-xs font-bold min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}