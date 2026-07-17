# Mobile Shop — ITX Frontend Test

Mini-aplicación SPA para comprar dispositivos móviles, desarrollada con **React + Vite**.

## Vistas

- **PLP (Product List Page)** — listado de productos en grid adaptativo (máx. 4 por fila), con buscador en tiempo real que filtra por marca y modelo.
- **PDP (Product Details Page)** — detalle del producto a dos columnas: imagen a la izquierda; descripción y acciones (selectores de almacenamiento/color y botón de añadir a la cesta) a la derecha.

Ambas vistas comparten una cabecera con el título (enlace a la vista principal), breadcrumbs y el contador de ítems de la cesta.

## Requisitos

- Node.js >= 20
- [pnpm](https://pnpm.io/) >= 10

## Scripts

```bash
pnpm install      # instalar dependencias

pnpm start        # modo desarrollo (Vite dev server)
pnpm build        # compilación para producción (dist/)
pnpm test         # lanzamiento de tests (Vitest + Testing Library)
pnpm lint         # comprobación de código (ESLint)
```

Los scripts también funcionan con `npm run <script>`, pero el hook pre-commit ejecuta `pnpm`, así que para desarrollar y commitear se necesita pnpm.

## Stack y decisiones técnicas

- **React 19 + Vite 8** — SPA con enrutado en cliente (sin SSR).
- **TypeScript** (strict) — tipado del dominio y de los servicios.
- **Tailwind CSS 4** — estilos utility-first, sin CSS de componentes.
- **Vitest + React Testing Library** — tests unitarios y de componentes.
- **ESLint** (flat config) con las reglas recomendadas de React Hooks.
- **pnpm** — gestor de paquetes: instalación estricta (evita dependencias fantasma) y bloqueo por defecto de scripts de instalación de terceros.
- **husky** — hook pre-commit que ejecuta `lint`, `typecheck` y `test`, garantizando que cada commit deja la rama en verde.

## API

La aplicación se integra con el API de la prueba: `https://itx-frontend-test.onrender.com/`

- `GET /api/product` — listado de productos.
- `GET /api/product/:id` — detalle de un producto.
- `POST /api/cart` — añade un producto a la cesta (`{ id, colorCode, storageCode }` → `{ count }`).

Las respuestas del API se cachean en cliente con una **expiración de 1 hora**; pasado ese tiempo se revalida la información.

Notas sobre el API de la prueba:

- `POST /api/cart` responde siempre `{ count: 1 }` independientemente del estado de la cesta, así que la aplicación trata la respuesta como **incremento** y acumula el contador en cliente (persistido en `localStorage`).
- Los campos `displayResolution` y `displaySize` llegan intercambiados (las pulgadas en `displayResolution`, los píxeles en `displaySize`), y algunos specs pueden llegar como string o como array; los tipos y el formateo lo contemplan.

## Flujo de trabajo

Desarrollo evolutivo por hitos: cada feature se desarrolla en una rama `feature/<nombre>` y se integra en `main` mediante pull request.
