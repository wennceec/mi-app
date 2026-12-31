# 🛒 Mis productos

Aplicación web para ver y administrar una lista de productos. Está hecha con **React + TypeScript**, usa **Tailwind CSS** con **tokens de diseño**, carga los datos desde una **API simulada** y tiene **tests end-to-end con Playwright**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-tests-2EAD33?logo=playwright&logoColor=white)

---

## 📸 Capturas

| Cargando | Lista de productos | Después de quitar |
|:---:|:---:|:---:|
| ![Pantalla de carga](docs/cargando.png) | ![Lista de productos](docs/lista.png) | ![Lista después de quitar un producto](docs/quitar.png) |

> Las capturas se generan automáticamente con Playwright (ver [Generar las capturas](#-generar-las-capturas)).

---

## ✨ Funcionalidades

- **Carga de datos asíncrona** desde una API simulada, con un retardo que imita la red.
- **Estado de carga**: muestra "Cargando..." mientras llegan los datos.
- **Manejo de errores**: si la API falla, se muestra un mensaje de error en vez de romper la app.
- **Quitar productos** de la lista con un botón por tarjeta.
- **Indicador de stock**: los productos sin stock muestran "Agotado".
- **Diseño consistente** con tokens de diseño: colores y bordes definidos en un solo lugar.

---

## 🧰 Tecnologías

| Tecnología | Para qué se usa |
|---|---|
| [React 19](https://react.dev) | Interfaz basada en componentes |
| [TypeScript](https://www.typescriptlang.org) | Tipado estático de datos, props y estado |
| [Vite](https://vite.dev) | Servidor de desarrollo y build |
| [Tailwind CSS 4](https://tailwindcss.com) | Estilos con clases utilitarias y tokens (`@theme`) |
| [Playwright](https://playwright.dev) | Tests end-to-end en Chromium, Firefox y WebKit |
| [ESLint](https://eslint.org) | Análisis estático del código |

---

## 🚀 Cómo correr el proyecto

### Requisitos

- [Node.js](https://nodejs.org) 22 o superior
- npm (viene con Node.js)

### Instalación

```bash
git clone https://github.com/TU-USUARIO/mi-app.git
cd mi-app
npm install
```

### Modo desarrollo

```bash
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173) en el navegador.

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Revisa los tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run lint` | Revisa el código con ESLint |
| `npm test` | Corre los tests de Playwright |

---

## 🧪 Tests

Los tests son **end-to-end**: Playwright abre un navegador real, entra a la app y la usa como lo haría una persona.

```bash
# La primera vez, instalar los navegadores de Playwright
npx playwright install

# Correr todos los tests
npm test

# Ver el reporte en el navegador
npx playwright show-report
```

No hace falta tener la app encendida: Playwright la inicia sola (configurado en `webServer` dentro de `playwright.config.ts`).

### Qué se prueba

| Test | Qué comprueba |
|---|---|
| Muestra los productos después de cargar | Aparece "Cargando..." y luego los productos de la API |
| Quita un producto al hacer click en Quitar | Al hacer click en "Quitar", el producto desaparece de la lista |

Los tests buscan los elementos por su **rol y texto visible** (`getByRole`, `getByText`), como lo recomienda Playwright, en vez de depender de clases CSS. Así no se rompen si cambian los estilos.

---

## 🎨 Tokens de diseño

Los valores de diseño están definidos como **tokens** en `src/index.css`, con el bloque `@theme` de Tailwind 4:

```css
@theme {
  --color-primario: #16a34a;
  --color-peligro: #dc2626;
  --color-fondo: #f8fafc;
  --color-texto: #0f172a;
  --radius-tarjeta: 12px;
}
```

Tailwind genera las clases automáticamente a partir de cada token:

| Token | Valor | Clases generadas | Uso |
|---|---|---|---|
| `--color-primario` | `#16a34a` | `text-primario`, `bg-primario` | Título y precios |
| `--color-peligro` | `#dc2626` | `text-peligro`, `bg-peligro` | Botón "Quitar", "Agotado" y errores |
| `--color-fondo` | `#f8fafc` | `bg-fondo` | Fondo |
| `--color-texto` | `#0f172a` | `text-texto` | Texto principal |
| `--radius-tarjeta` | `12px` | `rounded-tarjeta` | Bordes de tarjetas y botones |

Los nombres describen **para qué** sirve cada valor (`primario`, `peligro`), no cómo se ve (`green-600`). Para cambiar el color principal de toda la app, basta con modificar una línea.

---

## 🔌 API simulada

La app no depende de un servidor real. `src/api.ts` simula uno:

```ts
export async function obtenerProductos(): Promise<Producto[]> {
  await esperar(800); // simula el tiempo de respuesta de la red
  return productos;
}
```

- Devuelve una **promesa**, igual que `fetch`, así que los componentes la usan con `async/await`.
- Tiene un **retardo de 800 ms** para que se vea el estado de carga.
- Los componentes **no saben** que la API es falsa: para conectar un servidor real solo hay que cambiar este archivo.

---

## 📁 Estructura del proyecto

```
mi-app/
├── docs/                    Capturas para este README
├── src/
│   ├── components/
│   │   └── ItemProducto.tsx Tarjeta de un producto
│   ├── api.ts               API simulada
│   ├── App.tsx              Componente principal: carga y estado de la lista
│   ├── index.css            Tailwind y tokens de diseño
│   ├── main.tsx             Punto de entrada de React
│   └── types.ts             Tipos compartidos (Producto)
├── tests/
│   ├── productos.spec.ts    Tests end-to-end
│   └── capturas.spec.ts     Genera las capturas del README
├── playwright.config.ts     Configuración de Playwright
└── vite.config.ts           Configuración de Vite y Tailwind
```

---

## 🧠 Decisiones técnicas

- **Separación de responsabilidades**: `App` maneja los datos y el estado; `ItemProducto` solo muestra un producto y avisa cuando se quiere quitar (`onQuitar`).
- **Tipos compartidos** en `types.ts`, usados por la API, los componentes y el estado.
- **Tres estados para la carga** (`productos`, `cargando`, `error`) con `try / catch / finally`, para que la interfaz siempre muestre algo coherente.
- **Estado inmutable**: los productos se quitan con `filter`, que crea un array nuevo en vez de modificar el existente.
- **`key` con el `id`** de cada producto, para que React identifique cada elemento de la lista.

---

## 🔭 Posibles mejoras

- Formulario para **agregar productos**.
- Formatear los precios con `Intl.NumberFormat` (por ejemplo, `$3.400`).
- Simular la API a nivel de red con [MSW](https://mswjs.io).
- Agregar un test para el **estado de error**.
- Persistir los cambios en `localStorage`.

---

## 📸 Generar las capturas

Las imágenes de `docs/` se generan con Playwright:

```bash
npx playwright test capturas --project=chromium
```

---

## 👤 Autor

**Wence** · [GitHub](https://github.com/TU-USUARIO)
