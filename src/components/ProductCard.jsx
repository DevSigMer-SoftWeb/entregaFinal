import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { useCarrito } from "../context/CarritoContext";

export default function ProductCard({ producto }) {
  const { carrito, agregarAlCarrito } = useCarrito();
  const [agregado, setAgregado] = useState(false);

  // Verifica cuántas unidades de este producto ya están en el carrito
  const itemEnCarrito = carrito.find((item) => item.id === producto.id);
  const cantidadActual = itemEnCarrito ? itemEnCarrito.cantidad : 0;

  const handleAgregar = () => {
    agregarAlCarrito(producto);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1200);
  };

  return (
    <article className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col justify-between border border-gray-200">
      {/* Imagen del producto */}
      <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
        <img
          src={producto.imagen || "https://placehold.co/400x300?text=Sin+Imagen"}
          alt={producto.nombre}
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/400x300?text=Sin+Imagen";
          }}
          className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
        />

        {cantidadActual > 0 && (
          <span className="absolute top-2.5 right-2.5 bg-indigo-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow">
            En carrito: {cantidadActual}
          </span>
        )}
      </div>

      {/* Información y acción */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-indigo-600">
            {producto.categoria || "General"}
          </span>
          <h3 className="text-lg font-bold text-gray-800 mt-1 line-clamp-1">
            {producto.nombre}
          </h3>
          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
            {producto.descripcion}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <span className="text-xl font-bold text-gray-900">
            ${Number(producto.precio).toLocaleString("es-AR")}
          </span>

          <button
            type="button"
            onClick={handleAgregar}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white transition cursor-pointer ${
              agregado
                ? "bg-emerald-600"
                : "bg-indigo-600 hover:bg-indigo-700 active:scale-95"
            }`}
          >
            {agregado ? (
              <>
                <Check className="w-4 h-4" />
                <span>Agregado</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Agregar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}