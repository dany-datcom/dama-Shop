<div align="center">
  <img src="client/public/damalogo2.png" alt="Dama Shop" width="100" />
  <h1>Dama Shop</h1>
  <p>A digital storefront experience for fashion and accessories.</p>
  <p><strong>Status:</strong> frontend complete · API and database integration pending</p>
</div>

<div align="center">
  <img src="client/public/images/elegant.webp" alt="Dama Shop fashion inspiration" width="100%" />
</div>

## About the project

Dama Shop is a portfolio project for a responsive fashion storefront. It combines a React catalog experience with an Express API and a PostgreSQL data foundation.

The frontend interface is complete. For now, the catalog uses local data and the product detail page uses demo data. The frontend does not yet consume the API or PostgreSQL, and the application is not yet launched as a unified full-stack system. Purchases and payments are not processed.

## Current status

| Area | Status |
| --- | --- |
| Frontend interface and navigation | Complete |
| Catalog and filters | Implemented with local data |
| Product REST API | Implemented; requires PostgreSQL |
| Database schema, migrations, and seed data | Available |
| Frontend → API → PostgreSQL integration | Pending |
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
    ├── data/               # Local catalog and demo product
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

The migrations prepare tables for categories, products, variants, images, inventory, customers, addresses, orders, payments, and shipments. Initial category and product seed data is available. Although the schema includes orders, payments, and shipments, the API currently implements product operations and a database health check only.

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

Create `server/.env` with the credentials for your environment:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dama_shop
DB_USER=postgres
DB_PASSWORD=your_password
```

Do not commit `.env` files or credentials to the repository.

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

> Running both processes lets you try the frontend and API separately. The interface still uses local data; connecting it to the API is the next project milestone.

## Available API endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Checks the PostgreSQL connection |
| `GET` | `/api/products` | Lists active products |
| `GET` | `/api/products/:id` | Gets an active product |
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

## Roadmap

1. Connect the catalog and product detail pages to the API.
2. Coordinate frontend and backend startup for local development.
3. Implement a shopping cart and order creation.
4. Complete payment and shipping flows.
5. Add automated tests for the frontend and API.
