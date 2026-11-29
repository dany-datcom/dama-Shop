
BEGIN;

-- =========================================
-- 1. ORDERS
-- =========================================

CREATE TABLE orders (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    order_number VARCHAR(40) NOT NULL UNIQUE,

    customer_id BIGINT,

    -- Snapshot del comprador
    customer_first_name VARCHAR(100) NOT NULL,
    customer_last_name VARCHAR(100),
    customer_email VARCHAR(255),
    customer_phone VARCHAR(30),

    -- Referencia opcional a una dirección guardada
    customer_address_id BIGINT,

    -- Snapshot de la dirección de entrega
    shipping_province VARCHAR(100) NOT NULL,
    shipping_canton VARCHAR(100) NOT NULL,
    shipping_district VARCHAR(100) NOT NULL,
    shipping_exact_address TEXT NOT NULL,
    shipping_instructions TEXT,

    order_status VARCHAR(30) NOT NULL DEFAULT 'pending',

    subtotal NUMERIC(12,2) NOT NULL,
    discount_amount NUMERIC(12,2) NOT NULL DEFAULT 0,
    shipping_cost NUMERIC(12,2) NOT NULL DEFAULT 0,
    total NUMERIC(12,2) NOT NULL,

    notes TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_orders_address
        FOREIGN KEY (customer_address_id)
        REFERENCES customer_addresses(id)
        ON DELETE SET NULL,

    CONSTRAINT orders_status_valid
        CHECK (
            order_status IN (
                'pending',
                'confirmed',
                'processing',
                'shipped',
                'delivered',
                'cancelled'
            )
        ),

    CONSTRAINT orders_subtotal_valid
        CHECK (subtotal >= 0),

    CONSTRAINT orders_discount_valid
        CHECK (discount_amount >= 0 AND discount_amount <= subtotal),

    CONSTRAINT orders_shipping_valid
        CHECK (shipping_cost >= 0),

    CONSTRAINT orders_total_valid
        CHECK (
            total = subtotal - discount_amount + shipping_cost
        ),

    CONSTRAINT orders_customer_name_not_empty
        CHECK (LENGTH(BTRIM(customer_first_name)) > 0),

    CONSTRAINT orders_province_not_empty
        CHECK (LENGTH(BTRIM(shipping_province)) > 0),

    CONSTRAINT orders_canton_not_empty
        CHECK (LENGTH(BTRIM(shipping_canton)) > 0),

    CONSTRAINT orders_district_not_empty
        CHECK (LENGTH(BTRIM(shipping_district)) > 0),

    CONSTRAINT orders_address_not_empty
        CHECK (LENGTH(BTRIM(shipping_exact_address)) > 0)
);

CREATE INDEX idx_orders_customer
    ON orders (customer_id);

CREATE INDEX idx_orders_status
    ON orders (order_status);

CREATE INDEX idx_orders_created_at
    ON orders (created_at DESC);


-- =========================================
-- 2. ORDER ITEMS
-- =========================================

CREATE TABLE order_items (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    order_id BIGINT NOT NULL,
    variant_id BIGINT NOT NULL,

    -- Snapshot del producto comprado
    product_name VARCHAR(150) NOT NULL,
    sku VARCHAR(80) NOT NULL,
    color VARCHAR(60),
    size VARCHAR(40),

    unit_price NUMERIC(10,2) NOT NULL,
    quantity INTEGER NOT NULL,

    line_total NUMERIC(12,2)
        GENERATED ALWAYS AS (unit_price * quantity) STORED,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_order_items_order
        FOREIGN KEY (order_id)
        REFERENCES orders(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_order_items_variant
        FOREIGN KEY (variant_id)
        REFERENCES product_variants(id)
        ON DELETE RESTRICT,

    CONSTRAINT order_items_price_valid
        CHECK (unit_price >= 0),

    CONSTRAINT order_items_quantity_valid
        CHECK (quantity > 0),

    CONSTRAINT order_items_product_name_not_empty
        CHECK (LENGTH(BTRIM(product_name)) > 0),

    CONSTRAINT order_items_sku_not_empty
        CHECK (LENGTH(BTRIM(sku)) > 0)
);

CREATE INDEX idx_order_items_order
    ON order_items (order_id);

CREATE INDEX idx_order_items_variant
    ON order_items (variant_id);

COMMIT;
