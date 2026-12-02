<div align="center">
  <img src="client/public/damalogo2.png" alt="Dama Shop" width="100" />
  <h1>Dama Shop</h1>
  <p>A digital storefront experience for fashion and accessories.</p>
  <p><strong>Status:</strong> frontend and API integration in progress · production deployment pending</p>
</div>

<div align="center">
  <img src="client/public/images/elegant.webp" alt="Dama Shop fashion inspiration" width="100%" />
</div>

## About the project

Dama Shop is a portfolio project for a responsive fashion storefront. It combines a React catalog experience with an Express API and a PostgreSQL data foundation.

The homepage and catalog consume products from the Express API. The product detail page still uses demo data, and purchases and payments are not processed. Production hosting and the Neon database are not yet configured.

## Current status

| Area | Status |
| --- | --- |
| Frontend interface and navigation | Complete |
| Homepage and catalog | Connected to the product API |
| Product REST API | Implemented; requires PostgreSQL |
| Database schema, migrations, and seed data | Available |
| Frontend → API → PostgreSQL integration | Implemented locally; production setup pending |
| Functional cart, orders, and payments | Pending |
| Coordinated frontend and backend startup | Pending |

## Frontend features

- Homepage with featured products and a link to the collection.
- Catalog with search, category filters, and sorting options.
- Responsive layout, shared navigation, and about, contact, and not-found pages.
- Product detail interface with visual controls for color, size, and quantity.
- Demo catalog containing 28 products in `client/src/data/products.json`.

The product detail page and contact form are demonstrations: the add-to-bag button and form submission do not perform real operations yet.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router |
| Styling | CSS Modules, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Request validation | Zod |
| Persistence | PostgreSQL, SQL, `pg` |

## Architecture

```text
client/
├── public/                 # Brand assets, images, and static resources
└── src/
    ├── app/                # Router and shared layout
    ├── components/         # Header, footer, and product cards
    ├── services/           # API client
    ├── types/              # API data types
    └── pages/              # Home, catalog, product, about, and contact

server/
├── database/
│   ├── migrations/         # PostgreSQL schema and changes
│   └── seeds/              # Initial categories and catalog
└── src/
    ├── config/             # PostgreSQL connection
    ├── middleware/         # Request validation
    └── modules/products/   # Routes, controllers, services, and repository
```

### Database

The migrations prepare tables for categories, products, variants, images, inventory, customers, addresses, orders, payments, and shipments. Initial category and product seed data is available. Although the schema includes orders, payments, and shipments, the API currently implements product and category operations and a database health check only.

## Prerequisites

- Node.js and npm.
- PostgreSQL.
- `psql` available in your terminal, or a tool such as pgAdmin to create and manage the database.

## Getting started

Run these commands from the repository root.

### 1. Install dependencies

```bash
npm --prefix client install
npm --prefix server install
```

### 2. Create and configure the database

Create a PostgreSQL database named `dama_shop`. For example:

```bash
createdb -U postgres dama_shop
```

Configure `server/.env` with the credentials for your environment. It supports the existing local database variables or a PostgreSQL connection URL:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dama_shop
DB_USER=postgres
DB_PASSWORD=your_password
CLIENT_URL=http://localhost:5173
```

For Neon, set `DATABASE_URL` to the connection string provided by Neon instead of the `DB_*` fields. `server/.env.example` contains a placeholder. The frontend API base URL is set in `client/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Do not commit `.env` files or credentials to the repository; `.gitignore` excludes them.

### 3. Run database migrations

Run the migrations in order from the repository root:

```bash
psql -U postgres -d dama_shop -f server/database/migrations/001_create_catalog.sql
psql -U postgres -d dama_shop -f server/database/migrations/002_create_inventory.sql
psql -U postgres -d dama_shop -f server/database/migrations/003_create_customers.sql
psql -U postgres -d dama_shop -f server/database/migrations/004_create_orders.sql
psql -U postgres -d dama_shop -f server/database/migrations/005_create_payments_shipments.sql
psql -U postgres -d dama_shop -f server/database/migrations/006_add_category_translations.sql
psql -U postgres -d dama_shop -f server/database/migrations/007_add_product_translations_and_details.sql
```

### 4. Load seed data

```bash
psql -U postgres -d dama_shop -f server/database/seeds/001_seed_categories.sql
psql -U postgres -d dama_shop -f server/database/seeds/002_seed_products.sql
```

### 5. Start the frontend and backend

Open two terminals from the repository root.

**Terminal 1 — API:**

```bash
npm run dev:server
```

The API will be available at `http://localhost:3000`.

**Terminal 2 — frontend:**

```bash
npm run dev:client
```

Vite prints the local URL in the terminal, typically `http://localhost:5173`.

The homepage and catalog fetch data from the API, so both processes and a configured database must be running.

## Available API endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Checks the PostgreSQL connection |
| `GET` | `/api/products` | Lists active products |
| `GET` | `/api/products/:id` | Gets an active product |
| `GET` | `/api/categories` | Lists active categories |
| `POST` | `/api/products` | Creates a product |
| `PUT` | `/api/products/:id` | Updates a product |
| `DELETE` | `/api/products/:id` | Deactivates a product |

Product creation and update requests are validated with Zod. The health endpoint queries PostgreSQL, so the database must be configured and available.

## Build

```bash
npm run build:client
npm --prefix server run build
```

The frontend runs a TypeScript check before creating the Vite production build. The backend is compiled with TypeScript.

## Production deployment

### Neon database

Create a PostgreSQL database in Neon and copy its connection string into the Render service's `DATABASE_URL` environment variable. Keep the URL private. To initialize a new Neon database, run the seven migration files in `server/database/migrations/` in numerical order, then run the seed files in `server/database/seeds/` if you want the sample catalog.

To transfer an existing local database instead, use `pg_dump` to export it and `psql` to import the dump into Neon. Treat the dump as sensitive if it contains customer or order data, and do not commit it.

### Render API

The root `render.yaml` configures a Node web service rooted at `server`, with `npm install && npm run build`, `npm start`, and `/api/health` as its health check. Set `DATABASE_URL` and `CLIENT_URL` in Render; `CLIENT_URL` must be the deployed Vercel origin (for example, `https://your-store.vercel.app`).

### Vercel frontend

Import the repository into Vercel and set the project root to `client`. Use `npm run build` and `dist` as the output directory. Set `VITE_API_URL` to the Render API base URL, including `/api` (for example, `https://your-api.onrender.com/api`). `client/vercel.json` sends client-side routes to the Vite entry point.

After deployment, verify `/api/health`, `/api/products`, and `/api/categories` on Render, then test the homepage and catalog using the Vercel URL. The live services and database must be created and configured in their respective provider dashboards.

## Roadmap

1. Connect the product detail page to the API.
2. Deploy the frontend, API, and database to production.
3. Implement a shopping cart and order creation.
4. Complete payment and shipping flows.
5. Add automated tests for the frontend and API.
