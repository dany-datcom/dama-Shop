# Dama Shop

An online fashion and accessories store built as a portfolio project. Dama Shop combines a visual product-catalog experience with a backend and data foundation designed to grow into a full e-commerce platform.

> **Project status:** The visual catalog is implemented in the frontend. The backend and database schema are still in development; the interface currently uses local data and does not process purchases.

## Current features

- Homepage featuring the brand, product categories, and selected products.
- Product catalog powered by a local JSON file, including images, prices, and product details.
- Reusable components for navigation, product cards, and the footer.
- Responsive styling with CSS Modules.
- PostgreSQL relational schema and migrations for the catalog, product variants and inventory, customers, orders, payments, and shipments.
- Initial API health endpoint for checking the database connection.

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Styling | CSS Modules, Tailwind CSS |
| Backend (in development) | Node.js, Express, TypeScript |
| Database (in development) | PostgreSQL, SQL |

## Project structure

```text
.
├── client/
│   ├── public/images/       # Brand assets and product images
│   └── src/
│       ├── components/      # Header, footer, and product card
│       ├── data/            # Local product catalog
│       └── App.tsx          # Homepage
├── server/
│   ├── database/
│   │   ├── migrations/      # Database schema and migrations
│   │   └── seeds/           # Initial sample data
│   └── src/                 # API and PostgreSQL configuration
└── package.json             # Workspace development commands
```

## Requirements

- Node.js and npm
- PostgreSQL for backend development

## Run the frontend

From the repository root:

```bash
npm --prefix client install
npm run dev:client
```

Vite prints the local URL in the terminal, typically `http://localhost:5173`.

To create a production build of the client:

```bash
npm run build:client
```

## API and database

The server includes an initial `GET /api/health` endpoint that queries PostgreSQL. Configure the database connection with these environment variables:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dama_shop
DB_USER=postgres
DB_PASSWORD=your_password
```

SQL migrations are located in `server/database/migrations/`, and sample data is in `server/database/seeds/`. Before running the API, configure PostgreSQL and review the dependencies and scripts in `server/package.json`; the backend is not yet integrated with the product catalog.

## Next steps

- Connect the frontend catalog to the API and PostgreSQL.
- Implement a shopping cart and order creation.
- Complete payment and shipment-tracking flows.
- Add tests for the application and its endpoints.

---

Personal e-commerce project in progress.
