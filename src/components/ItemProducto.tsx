import type { Producto } from "../types";

type ItemProductoProps = {
  producto: Producto;
  onQuitar: (id: number) => void;
};

function ItemProducto({ producto, onQuitar }: ItemProductoProps) {
  return (
    <div className="flex items-center justify-between rounded-tarjeta border border-borde p-5">
      <div>
        <h3 className="font-bold text-texto">{producto.nombre}</h3>
        <p className="text-primario">${producto.precio}</p>
        {!producto.enStock && <span className="text-peligro">Agotado!</span>}
      </div>
      <button
        onClick={() => onQuitar(producto.id)}
        className="rounded-tarjeta bg-peligro px-3 py-1 text-white"
      >
        Quitar
      </button>
    </div>
  );
}

export default ItemProducto;