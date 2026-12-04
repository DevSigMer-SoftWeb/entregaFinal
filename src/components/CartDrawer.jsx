import { X, Plus, Minus, Trash2 } from "lucide-react";
import { useCarrito } from "../context/CarritoContext";

export default function CartDrawer({ isOpen, onClose }) {
  const {
    carrito,
    incrementar,
    decrementar,
    eliminarDelCarrito,
    vaciarCarrito,
    totalPrecio,
  } = useCarrito();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Fondo oscuro */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 transition-opacity"
      />

      {/* Panel lateral */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="p-5 border-b flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Tu Carrito</h2>
          <button
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lista de productos */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {carrito.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p className="font-medium">El carrito está vacío.</p>
              <p className="text-sm mt-1">Agrega productos desde el catálogo para comenzar.</p>
            </div>
          ) : (
            carrito.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 items-center border rounded-xl p-3 bg-gray-50/60"
              >
                <img
                  src={item.imagen || "https://via.placeholder.com/80"}
                  alt={item.nombre}
                  className="w-16 h-16 rounded-lg object-cover shrink-0 border bg-white"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">{item.nombre}</h3>
                  <p className="text-sm text-gray-500">
                    ${item.precio} c/u ·{" "}
                    <span className="font-medium text-gray-700">
                      ${(item.precio * item.cantidad).toFixed(2)}
                    </span>
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => decrementar(item.id)}
                      aria-label={`Disminuir cantidad de ${item.nombre}`}
                      className="p-1 rounded border bg-white hover:bg-gray-100"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-semibold w-6 text-center">
                      {item.cantidad}
                    </span>
                    <button
                      onClick={() => incrementar(item.id)}
                      aria-label={`Aumentar cantidad de ${item.nombre}`}
                      className="p-1 rounded border bg-white hover:bg-gray-100"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => eliminarDelCarrito(item.id)}
                  aria-label={`Eliminar ${item.nombre}`}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Pie con total y acciones */}
        {carrito.length > 0 && (
          <div className="p-5 border-t bg-white space-y-3">
            <div className="flex items-center justify-between text-base font-bold text-gray-900">
              <span>Total</span>
              <span>${totalPrecio.toFixed(2)}</span>
            </div>

            <button
              onClick={() => {
                alert("¡Compra registrada con éxito!");
                vaciarCarrito();
                onClose();
              }}
              className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
            >
              Finalizar compra
            </button>

            <button
              onClick={vaciarCarrito}
              className="w-full py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}