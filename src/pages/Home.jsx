import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { useCarrito } from "../context/CarritoContext";

export default function Home() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Búsqueda y paginación
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 6;

  const { agregarAlCarrito } = useCarrito();

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, "productos"));
        const docs = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProductos(docs);
      } catch (err) {
        setError("Error al cargar los productos. Intenta nuevamente más tarde.");
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, []);

  // Filtrado en tiempo real
  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.categoria?.toLowerCase().includes(busqueda.toLowerCase())
  );

  // Reiniciar a página 1 cuando cambia la búsqueda
  const handleBusqueda = (e) => {
    setBusqueda(e.target.value);
    setPaginaActual(1);
  };

  // Lógica de paginación
  const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);
  const indiceUltimo = paginaActual * productosPorPagina;
  const indicePrimero = indiceUltimo - productosPorPagina;
  const productosPaginados = productosFiltrados.slice(indicePrimero, indiceUltimo);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto mt-10 p-4 bg-red-100 text-red-700 rounded-lg text-center">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Barra de búsqueda */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Buscar productos por nombre o categoría..."
          value={busqueda}
          onChange={handleBusqueda}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Grilla de productos */}
      {productosPaginados.length === 0 ? (
        <p className="text-center text-gray-500">No se encontraron productos.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productosPaginados.map((prod) => (
            <div key={prod.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col justify-between border">
              <img
                src={prod.imagen || "https://via.placeholder.com/300"}
                alt={prod.nombre}
                className="h-48 w-full object-cover"
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase font-semibold text-indigo-600">
                    {prod.categoria || "General"}
                  </span>
                  <h3 className="text-lg font-bold text-gray-800 mt-1">{prod.nombre}</h3>
                  <p className="text-gray-600 text-sm mt-1">{prod.descripcion}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900">${prod.precio}</span>
                  <button
                    onClick={() => agregarAlCarrito(prod)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Paginador */}
      {totalPaginas > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            disabled={paginaActual === 1}
            onClick={() => setPaginaActual((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
          >
            Anterior
          </button>
          {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setPaginaActual(num)}
              className={`px-3 py-1 border rounded ${
                paginaActual === num ? "bg-indigo-600 text-white" : "hover:bg-gray-100"
              }`}
            >
              {num}
            </button>
          ))}
          <button
            disabled={paginaActual === totalPaginas}
            onClick={() => setPaginaActual((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}