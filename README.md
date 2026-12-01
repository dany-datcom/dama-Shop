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
- PostgreSQL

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

The backend is an Express and TypeScript API with a PostgreSQL connection pool. It currently provides a health endpoint and CRUD operations for active products.

Create a PostgreSQL database named `dama_shop` and configure the server environment variables in `server/.env`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dama_shop
DB_USER=postgres
DB_PASSWORD=your_password
```

Apply the SQL migrations in numeric order:

```bash
psql -U postgres -d dama_shop -f server/database/migrations/001_create_catalog.sql
psql -U postgres -d dama_shop -f server/database/migrations/002_create_inventory.sql
psql -U postgres -d dama_shop -f server/database/migrations/003_create_customers.sql
psql -U postgres -d dama_shop -f server/database/migrations/004_create_orders.sql
psql -U postgres -d dama_shop -f server/database/migrations/005_create_payments_shipments.sql
psql -U postgres -d dama_shop -f server/database/migrations/006_add_category_translations.sql
psql -U postgres -d dama_shop -f server/database/migrations/007_add_product_translations_and_details.sql
```

Optionally, load the initial categories and product catalog:

```bash
psql -U postgres -d dama_shop -f server/database/seeds/001_seed_categories.sql
psql -U postgres -d dama_shop -f server/database/seeds/002_seed_products.sql
```

Start the backend in development mode:

```bash
npm run dev:server
```

Build and run the compiled server:

```bash
npm --prefix server run build
npm --prefix server start
```

### API endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Checks the PostgreSQL connection |
| `GET` | `/api/products` | Lists active products |
| `GET` | `/api/products/:id` | Gets an active product by ID |
| `POST` | `/api/products` | Creates a product |
| `PUT` | `/api/products/:id` | Updates a product |
| `DELETE` | `/api/products/:id` | Deactivates a product |

Product create and update requests are validated with Zod. The database name can be changed by setting `DB_NAME` in `server/.env`.

## Next steps

- Connect the frontend catalog to the API and PostgreSQL.
- Implement a shopping cart and order creation.
- Complete payment and shipment-tracking flows.
- Add tests for the application and its endpoints.

---

Personal e-commerce project in progress.
