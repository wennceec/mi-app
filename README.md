# Mis productos

App de lista de productos hecha con React + TypeScript.

## Tecnologías

- **React 19 + TypeScript** con Vite
- **Tailwind CSS 4** con tokens de diseño (definidos con `@theme` en `src/index.css`)
- **API simulada** con retardo y manejo de errores (`src/api.ts`)
- **Playwright** para tests end-to-end

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir http://localhost:5173

## Tests

```bash
npx playwright test
```

## Estructura

```
src/
├── components/   Componentes de la interfaz
├── api.ts        API simulada
├── types.ts      Tipos de TypeScript
└── index.css     Tailwind y tokens de diseño
```

## Decisiones

- Los colores y bordes se definen como tokens, así se cambian en un solo lugar.
- La API simulada devuelve promesas igual que `fetch`: para usar un servidor real solo hay que cambiar `api.ts`.
- La app muestra estados de carga y de error.

## Posibles mejoras

- Usar MSW para simular la API a nivel de red.
- Agregar tests para el estado de error.
```
