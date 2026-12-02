<div align="center">
  <img src="client/public/damalogo2.png" alt="Dama Shop logo" width="96" />
  <h1>Dama Shop</h1>
  <p>A work-in-progress storefront for fashion and accessories.</p>
  <p><strong>Status:</strong> Work in Progress · Shopping and administration features are still under development</p>
</div>

<div align="center">
  <img src="client/public/images/elegant.webp" alt="Dama Shop fashion collection" width="100%" />
</div>

Dama Shop is a work-in-progress full-stack e-commerce project for a fashion and accessories storefront. Its current scope is a product-browsing experience backed by a product and category API; shopping, checkout, customer accounts, payments, and store administration are not yet implemented.

## Project status: Work in Progress

The customer-facing frontend and API are deployed, and the API currently connects to its database. Deployment does not mean the application is a complete or transactional online store.

## Live deployments

- **Frontend:** [dama-shop.vercel.app](https://dama-shop.vercel.app)
- **Backend API:** [dama-shop-back.onrender.com/api](https://dama-shop-back.onrender.com/api)
- **GitHub repository:** [dany-datcom/dama-Shop](https://github.com/dany-datcom/dama-Shop)

## Project overview

The repository contains a React single-page storefront, an Express REST API, and PostgreSQL migration and seed SQL. The storefront loads products and categories from the API on the home and catalog pages. Some screens are presentational prototypes, and the database contains foundations for future commerce features that do not yet have corresponding application workflows.

## Main objectives

- Build a customer-facing online storefront.
- Support product and category management, including product variants, images, and inventory.
- Add customer accounts and authentication.
- Implement a persistent cart and checkout.
- Manage orders and payments.
- Build a separate administrative application for operating the store.

These are project goals, not a claim that all of these capabilities exist today. See the [roadmap](#development-roadmap) for implementation status.

## Current implemented features

- Responsive storefront with home, catalog, product-detail, about, contact, and not-found pages.
- Home and catalog product data fetched from the API.
- Catalog search, category filtering, and client-side sorting by featured status, price, or name.
- Product and category read endpoints; product create, update, and soft-delete API operations.
- Product create and update request-body validation with Zod.
- PostgreSQL schema migrations and seed data for catalog and planned commerce entities.
- An API health endpoint that checks its PostgreSQL connection.

The product-detail page displays a local mock product; it does not fetch the selected product from the API. Its color, size, and quantity controls are demonstrative, and “Add to bag” does not create a cart. The contact form does not deliver messages. There is no customer authentication, checkout, payment processing, or administrative interface.

### Current API routes

| Method | Route | Current behavior |
| --- | --- | --- |
| `GET` | `/api/health` | Checks the database connection |
| `GET` | `/api/products` | Returns active products with category, image, and active variant data |
| `GET` | `/api/products/:id` | Returns an active product |
| `POST` | `/api/products` | Creates a product; request body is Zod-validated |
| `PUT` | `/api/products/:id` | Updates a product; request body is Zod-validated |
| `DELETE` | `/api/products/:id` | Deactivates a product (soft delete) |
| `GET` | `/api/categories` | Lists categories |

The product write routes are API operations, not an administrative system. The current server does not register authentication or authorization middleware for them.

## Technology stack

| Area | Technologies verified in the repository |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router |
| Styling | CSS Modules and regular CSS |
| Backend | Node.js, Express, TypeScript |
| API validation | Zod |
| Database access | PostgreSQL, `pg` |
| Configuration | `dotenv` |
| Deployment configuration | Vercel frontend configuration and Render web-service configuration |

The repository supports a PostgreSQL `DATABASE_URL` but does not identify a specific database hosting provider. The deployment links above are the project’s published services; their provider configuration is maintained outside the checked-in application source.

## Repository structure

```text
.
├── package.json                 # Root development/build scripts
├── render.yaml                  # Render API service configuration
├── client/
│   ├── package.json             # Vite/React app dependencies and scripts
│   ├── vercel.json              # SPA route rewrite
│   ├── public/                  # Store branding and product images
│   └── src/
│       ├── main.tsx             # Active Vite/React entry point
│       ├── app/                 # React Router, shared store layout
│       ├── components/          # Header, footer, product card
│       ├── data/                # Mock product and static sample catalog
│       ├── pages/               # Home, catalog, product, about, contact, 404
│       ├── services/            # Frontend API requests
│       └── types/               # Product and category types
├── server/
│   ├── package.json             # API development/build/start scripts
│   ├── database/
│   │   ├── migrations/          # Ordered PostgreSQL schema changes
│   │   └── seeds/               # Category and product sample data
│   └── src/
│       ├── server.ts            # Express app, API mounts, health/error handlers
│       ├── config/              # PostgreSQL pool configuration
│       ├── middleware/          # Request-body validation
│       └── modules/             # Product and category routes/services/repos
└── client/temp-react/           # Separate Vite starter/template files
```

The active frontend is the Vite app launched from `client/src/main.tsx`. The repository also contains unused starter/Next-shaped files, including `client/temp-react/`, `client/next.config.ts`, and `next-env.d.ts`; the configured frontend package does not use Next.js.

## Database overview

Seven SQL migration files define the schema:

| Tables | Purpose |
| --- | --- |
| `categories`, `products`, `product_variants`, `product_images` | Catalog, category relations, prices/stock per variant, and product images |
| `inventory_movements` | Stock movement records with movement type, quantity, and before/after stock |
| `customers`, `customer_addresses` | Customer/contact and address foundations |
| `orders`, `order_items` | Order and line-item foundations, including historical product/variant details and unit price |
| `payments`, `shipments` | Payment and shipment status/data foundations |

Foreign keys connect products to categories, variants and images to products, inventory movements to variants, customer addresses to customers, orders to customers/addresses, order items to orders/variants, and payments/shipments to orders. Constraints validate values such as nonnegative stock, supported status values, and order totals.

The seeds provide seven categories and 28 sample products, with variants, initial inventory movements, and product images. These schemas and seed records do not imply that customer, order, inventory, payment, or shipment workflows are available in the API. There is no migration runner in the package scripts; apply the SQL files explicitly in numeric order.

## Architecture overview

```text
Browser
  └── React + Vite storefront (Vercel)
        └── productService.ts
              └── Express REST API (Render)
                    └── pg connection pool
                          └── PostgreSQL database
```

The React Router app renders the storefront and requests products/categories from the API. Express mounts separate product and category modules, whose controllers call services and SQL repositories. The PostgreSQL pool accepts either a connection URL or individual local database settings. Database schema changes and sample data are currently maintained as SQL files rather than automatically applied at server startup.

## Development setup

### Prerequisites

- Node.js and npm.
- PostgreSQL for running the API locally.
- `psql` to apply the database migrations and seed files.

### Install dependencies

Run from the repository root:

```sh
npm --prefix client install
npm --prefix server install
```

There is no root `install` script; the frontend and backend have separate package manifests.

### Configure the database and environment

Create a local PostgreSQL database, then copy the example files:

```powershell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

Set `server/.env` to match your local PostgreSQL setup, or use a `DATABASE_URL` supplied by your database provider. Use the example values below only for local development and replace the database user/password with your own local credentials.

### Apply migrations and sample data

From the repository root, apply each migration in numeric order and then the seeds:

```sh
psql -U postgres -d dama_shop -f server/database/migrations/001_create_catalog.sql
psql -U postgres -d dama_shop -f server/database/migrations/002_create_inventory.sql
psql -U postgres -d dama_shop -f server/database/migrations/003_create_customers.sql
psql -U postgres -d dama_shop -f server/database/migrations/004_create_orders.sql
psql -U postgres -d dama_shop -f server/database/migrations/005_create_payments_shipments.sql
psql -U postgres -d dama_shop -f server/database/migrations/006_add_category_translations.sql
psql -U postgres -d dama_shop -f server/database/migrations/007_add_product_translations_and_details.sql
psql -U postgres -d dama_shop -f server/database/seeds/001_seed_categories.sql
psql -U postgres -d dama_shop -f server/database/seeds/002_seed_products.sql
```

Change `postgres` and `dama_shop` to match your local database user and database name.

### Configure environment variables

`server/.env.example`:

```env
PORT=3000
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
CLIENT_URL=http://localhost:5173
```

The `DATABASE_URL` above is a placeholder; replace it with a connection string for your local database. Alternatively, remove `DATABASE_URL` and set `DB_HOST=localhost`, `DB_PORT=5432`, `DB_NAME=dama_shop`, `DB_USER=postgres`, and `DB_PASSWORD=replace_with_local_password`. The server prefers `DATABASE_URL` when both configurations are present. `DB_PORT` defaults to `5432`; `PORT` defaults to `3000`. `CLIENT_URL` defaults to `http://localhost:5173` outside production and is required in production.

`client/.env.example`:

```env
VITE_API_URL=http://localhost:3000/api
```

The frontend requires `VITE_API_URL` and uses it as the API base URL. Do not commit populated `.env` files or real credentials.

### Start the application

Open two terminals at the repository root:

```sh
npm run dev:server
```

```sh
npm run dev:client
```

The API listens on port `3000` by default; Vite prints the frontend URL when it starts (typically `http://localhost:5173`). Both services and a configured database are needed to load the live catalog.

## Available development scripts

| Command | Defined by | Purpose |
| --- | --- | --- |
| `npm run dev:client` | Root | Starts the Vite development server |
| `npm run dev:server` | Root | Starts the API with `tsx watch` |
| `npm run build:client` | Root | Type-checks and builds the frontend |
| `npm --prefix client run lint` | Client package | Runs ESLint |
| `npm --prefix client run preview` | Client package | Previews the built frontend |
| `npm --prefix server run build` | Server package | Compiles the API with TypeScript |
| `npm --prefix server start` | Server package | Starts the compiled API |

No test script or tracked test/spec files were found in the repository.

## Development roadmap

Status legend: `[x]` implemented and verifiable; `[~]` partially implemented or further work is required; `[ ]` not implemented.

### Phase 1 — Preparation

- [x] Create repository and monorepo structure (`client/` and `server/`).
- [x] Configure React, Vite, and TypeScript.
- [x] Configure Express and TypeScript.
- [x] Configure environment variables and example files.
- [x] Configure development scripts for client and server.

### Phase 2 — Database

- [~] Install/configure PostgreSQL: application connection configuration and migrations exist; local/hosted database provisioning is external to this repository.
- [x] Define relational entities and relationships in the SQL schema.
- [x] Create tables and relationships.
- [x] Create ordered SQL migration files.
- [x] Insert initial sample/test catalog data.

### Phase 3 — Backend: Products

- [x] Configure PostgreSQL connection using `pg`.
- [x] Create product module.
- [~] Implement SQL CRUD: product create, read, update, and soft-delete operations exist; variant/image CRUD and category writes are absent.
- [x] Create services, controllers, repositories, and routes.
- [x] Validate product create/update request bodies with Zod.
- [ ] Add automated endpoint tests; no test suite is present.

### Phase 4 — Frontend: Catalog

- [x] Configure React Router.
- [x] Create page and component structure.
- [x] Implement shared header, footer, and product card components.
- [x] Create catalog page with search, category filtering, and sorting.
- [~] Create product detail page: the page exists but currently displays mock data and is not connected to the API.
- [~] Connect frontend to API: home/catalog data is fetched; product details remain disconnected.

### Phase 5 — Shopping Cart

- [ ] Create cart state management.
- [ ] Add and remove products from a cart.
- [ ] Update cart quantities.
- [ ] Calculate cart subtotal and total.
- [ ] Persist cart data.

### Phase 6 — Customers and Authentication

- [x] Create customer and address tables.
- [ ] Implement customer registration and login.
- [ ] Implement password handling and sessions.
- [ ] Create customer profile.
- [ ] Protect private routes.

### Phase 7 — Orders and Payments

- [x] Create orders and order-item tables.
- [ ] Implement checkout.
- [x] Store historical product/variant details and unit price in order items.
- [ ] Integrate a payment provider.
- [~] Manage order and payment statuses: status columns and database constraints exist, but no order/payment API workflow is implemented.

### Phase 8 — Testing and Deployment

- [ ] Test endpoints and main application flows with an automated test suite.
- [x] Add centralized API error handling for validation, selected database errors, not-found products, and generic server failures.
- [ ] Review and implement application security and permissions.
- [x] Configure production environment/deployment settings in the repository.
- [x] Deploy frontend, backend, and database: the supplied frontend and API URLs responded during review; the API health check reported its database connected. The repository does not identify the database hosting provider.

## Planned administrative application

A separate administrative application is planned; no admin UI, administrative login, roles, or permissions are implemented. The database and product API provide foundations only, and the current product-write routes are not protected by an administrative authorization layer.

- [ ] Administrative authentication and authorization.
- [ ] Dashboard with store metrics.
- [~] Category management: category tables and a read-only list API exist; no management UI or write API exists.
- [~] Product management: product CRUD API exists; no admin UI or authorization exists.
- [~] Product variant management: variant schema and seed records exist; no variant management API/UI exists.
- [~] Image management: image schema and seed records exist; no image management API/UI exists.
- [~] Inventory management: variant stock and movement schema/seed foundations exist; no inventory operations UI/API exists.
- [~] Stock movement history: movement records are modeled and seeded; no history view/API exists.
- [~] Customer management: customer/address schema exists; no management workflow exists.
- [~] Order management: order schema exists; no management workflow exists.
- [~] Payment status monitoring: payment schema/status values exist; no monitoring workflow exists.
- [ ] Administrative roles and permissions.

## Known limitations and pending work

- No cart, order placement, checkout, payment processing, or shipment workflow.
- No customer authentication, authorization, profile, or protected routes.
- Product detail and contact form are prototypes; neither completes a backend operation.
- Category endpoints are read-only. Product create/update/delete endpoints are not an admin interface and currently have no registered authorization middleware.
- Variant, image, inventory, customer, order, payment, and shipment tables do not have corresponding operational APIs (except catalog reads that include variants and images).
- No automated tests or migration runner are included.
- Database provider identity and hosted database provisioning are not specified in the checked-in configuration.
- The frontend repository contains inactive starter/template files; the active app is the Vite/React application.

## Deployment overview

- **Frontend:** Vercel configuration in `client/vercel.json` rewrites client-side routes to the Vite app entry. Set the Vercel project root to `client`, use the package's `build` script, and publish `dist`.
- **Backend:** `render.yaml` configures a Node web service rooted at `server`, builds with `npm install && npm run build`, starts with `npm start`, and uses `/api/health` as its health check.
- **Database:** The server accepts `DATABASE_URL` or local `DB_*` settings. The Render configuration expects `DATABASE_URL`; configure it in the deployment environment, not in source control. The repository does not prove which hosted PostgreSQL provider is used.
- **Frontend API URL:** Set `VITE_API_URL` to the deployed API base URL, including `/api`.
- **CORS:** Set the backend `CLIENT_URL` to the deployed frontend origin. Production requires this setting.

Keep all production credentials in the hosting providers' environment-variable settings. Public availability of the services should not be interpreted as feature completeness.

## Contribution and future development

Dama Shop is an ongoing development project. Before adding a feature, check the roadmap and distinguish schema foundations from complete user-facing workflows. Prefer implementing and testing a complete vertical slice (API, validation, persistence, and UI) over treating a table or route as a finished feature. Do not commit credentials, and update this README when implementation status, scripts, routes, or deployment configuration changes.
