import { useState, useEffect } from "react";
import ItemProducto from "./components/ItemProducto";
import type { Producto } from "./types";
import { obtenerProductos } from "./api";

function App() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await obtenerProductos();
        setProductos(datos);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error desconocido");
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);

  function quitar(id: number) {
    setProductos(productos.filter((p) => p.id !== id));
  }

  if (cargando) return <p className="p-6">Cargando...</p>;
  if (error) return <p className="p-6 text-peligro">Error: {error}</p>;

  return (
    <div className="mx-auto max-w-md space-y-3 p-6">
      <h1 className="text-3xl font-bold text-primario">Mis productos :)</h1>
      {productos.map((p) => (
        <ItemProducto key={p.id} producto={p} onQuitar={quitar} />
      ))}
    </div>
  );
}

export default App;