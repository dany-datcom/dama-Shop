<div align="center">
  <img src="client/public/damalogo2.png" alt="Dama Shop" width="100" />
  <h1>Dama Shop</h1>
  <p>Una experiencia de tienda digital para moda y accesorios.</p>
  <p><strong>Estado:</strong> frontend terminado · integración con API y base de datos pendiente</p>
</div>

<div align="center">
  <img src="client/public/images/elegant.webp" alt="Inspiración de moda de Dama Shop" width="100%" />
</div>

## Sobre el proyecto

Dama Shop es un proyecto de portafolio que presenta una tienda de moda adaptable a distintos tamaños de pantalla. Incluye una experiencia de catálogo en React y una API en construcción con Express y PostgreSQL.

La interfaz del frontend está terminada. Por ahora, el catálogo se alimenta de datos locales y la vista de producto usa datos de demostración. El frontend todavía no consume la API ni los datos de PostgreSQL, y la aplicación aún no se inicia como un único conjunto full stack. No se procesan compras ni pagos.

## Estado actual

| Área | Estado |
| --- | --- |
| Interfaz y navegación del frontend | Terminadas |
| Catálogo y filtros | Implementados con datos locales |
| API REST de productos | Implementada; requiere PostgreSQL |
| Esquema, migraciones y datos iniciales | Disponibles |
| Integración frontend → API → PostgreSQL | Pendiente |
| Carrito, pedidos y pagos funcionales | Pendientes |
| Inicio coordinado de frontend y backend | Pendiente |

## Funcionalidades del frontend

- Página de inicio con productos destacados y acceso a la colección.
- Catálogo con búsqueda, filtros por categoría y opciones de ordenamiento.
- Diseño adaptable, navegación compartida y páginas de información, contacto y ruta no encontrada.
- Vista de detalle con controles visuales para color, talla y cantidad.
- Catálogo de demostración con 28 productos en `client/src/data/products.json`.

La vista de detalle y el formulario de contacto son demostrativos: el botón para agregar al bolso y el envío del formulario todavía no realizan operaciones reales.

## Tecnologías

| Capa | Tecnologías |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router |
| Estilos | CSS Modules, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Validación de solicitudes | Zod |
| Persistencia | PostgreSQL, SQL, `pg` |

## Arquitectura

```text
client/
├── public/                 # Marca, imágenes y recursos estáticos
└── src/
    ├── app/                # Enrutador y layout general
    ├── components/         # Header, footer y tarjetas de producto
    ├── data/               # Datos locales y producto de demostración
    └── pages/              # Inicio, catálogo, detalle, información y contacto

server/
├── database/
│   ├── migrations/         # Esquema y cambios de PostgreSQL
│   └── seeds/              # Categorías y catálogo inicial
└── src/
    ├── config/             # Conexión con PostgreSQL
    ├── middleware/         # Validación de solicitudes
    └── modules/products/   # Rutas, controladores, servicios y repositorio
```

### Base de datos

Las migraciones preparan tablas para categorías, productos, variantes, imágenes, inventario, clientes, direcciones, pedidos, pagos y envíos. Hay datos iniciales para categorías y productos. Aunque el esquema contempla pedidos, pagos y envíos, actualmente la API implementa operaciones únicamente para productos y una comprobación de conexión a la base de datos.

## Requisitos

- Node.js y npm.
- PostgreSQL.
- `psql` disponible en la terminal, o una herramienta como pgAdmin para crear y administrar la base de datos.

## Puesta en marcha local

Ejecuta estos comandos desde la raíz del repositorio.

### 1. Instalar dependencias

```bash
npm --prefix client install
npm --prefix server install
```

### 2. Crear y configurar la base de datos

Crea una base de datos llamada `dama_shop` en PostgreSQL. Por ejemplo:

```bash
createdb -U postgres dama_shop
```

Crea el archivo `server/.env` con las credenciales de tu entorno:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dama_shop
DB_USER=postgres
DB_PASSWORD=tu_contraseña
```

No subas el archivo `.env` ni credenciales al repositorio.

### 3. Aplicar migraciones

Desde la raíz, ejecuta las migraciones en orden:

```bash
psql -U postgres -d dama_shop -f server/database/migrations/001_create_catalog.sql
psql -U postgres -d dama_shop -f server/database/migrations/002_create_inventory.sql
psql -U postgres -d dama_shop -f server/database/migrations/003_create_customers.sql
psql -U postgres -d dama_shop -f server/database/migrations/004_create_orders.sql
psql -U postgres -d dama_shop -f server/database/migrations/005_create_payments_shipments.sql
psql -U postgres -d dama_shop -f server/database/migrations/006_add_category_translations.sql
psql -U postgres -d dama_shop -f server/database/migrations/007_add_product_translations_and_details.sql
```

### 4. Cargar datos iniciales

```bash
psql -U postgres -d dama_shop -f server/database/seeds/001_seed_categories.sql
psql -U postgres -d dama_shop -f server/database/seeds/002_seed_products.sql
```

### 5. Iniciar frontend y backend

Abre dos terminales desde la raíz del repositorio.

**Terminal 1 — API:**

```bash
npm run dev:server
```

La API estará disponible en `http://localhost:3000`.

**Terminal 2 — frontend:**

```bash
npm run dev:client
```

Vite muestra la dirección local en la terminal, normalmente `http://localhost:5173`.

> Iniciar ambos procesos permite probar el frontend y la API por separado. La interfaz todavía usa datos locales; conectarla con la API es el siguiente paso del proyecto.

## API disponible

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/health` | Comprueba la conexión con PostgreSQL |
| `GET` | `/api/products` | Lista productos activos |
| `GET` | `/api/products/:id` | Obtiene un producto activo |
| `POST` | `/api/products` | Crea un producto |
| `PUT` | `/api/products/:id` | Actualiza un producto |
| `DELETE` | `/api/products/:id` | Desactiva un producto |

Las solicitudes para crear y actualizar productos se validan con Zod. El endpoint de salud consulta PostgreSQL, por lo que requiere que la base de datos esté configurada y disponible.

## Compilación

```bash
npm run build:client
npm --prefix server run build
```

El frontend ejecuta la comprobación de TypeScript antes de generar la compilación de Vite. El backend se compila con TypeScript.

## Próximos pasos

1. Conectar el catálogo y el detalle de producto con los endpoints de la API.
2. Unificar la configuración de desarrollo para iniciar frontend y backend coordinadamente.
3. Implementar carrito y creación de pedidos.
4. Completar los flujos de pago y envío.
5. Añadir pruebas automatizadas para frontend y API.
