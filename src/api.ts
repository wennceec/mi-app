import type { Producto } from './types';

const productos: Producto[] = [
  { id: 1, nombre: "Pan", precio: 3400, enStock: true },
  { id: 2, nombre: "Leche", precio: 1200, enStock: false },
  { id: 3, nombre: "Huevos", precio: 4500, enStock: true },
];

// Espera "ms" milisegundos (simula lo que tarda la red)
function esperar(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function obtenerProductos(): Promise<Producto[]> {
  await esperar(800);
  return productos;
}