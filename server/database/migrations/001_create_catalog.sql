BEGIN;
-- =========================================
-- 1. CATEGORIES
-- =========================================
CREATE TABLE categories (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(120) NOT NULL,
    description TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT categories_name_not_empty 
        CHECK (LENGTH(BTRIM(name)) > 0)
);

CREATE UNIQUE INDEX uq_categories_slug
    ON categories (LOWER(BTRIM(slug)));

-- =========================================
-- 2. PRODUCTS
-- =========================================

CREATE TABLE products (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    category_id BIGINT NOT NULL,
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(180) NOT NULL,
    description TEXT,
    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_products_category
        FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE RESTRICT,

    CONSTRAINT products_name_not_empty
        CHECK (LENGTH(BTRIM(name)) > 0)
);

CREATE UNIQUE INDEX uq_products_slug
    ON products (LOWER(BTRIM(slug)));

CREATE INDEX idx_products_category
    ON products (category_id);

-- =========================================
-- 3. PRODUCT VARIANTS
-- =========================================

CREATE TABLE product_variants (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id BIGINT NOT NULL,
    sku VARCHAR(80) NOT NULL,
    color VARCHAR(60),
    size VARCHAR(40),
    price NUMERIC(10,2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_variants_product
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE RESTRICT,

    CONSTRAINT variants_price_non_negative
        CHECK (price >= 0),

    CONSTRAINT variants_stock_non_negative
        CHECK (stock >= 0),

    CONSTRAINT variants_sku_not_empty
        CHECK (LENGTH(BTRIM(sku)) > 0)
);

CREATE UNIQUE INDEX uq_variants_sku
    ON product_variants (LOWER(BTRIM(sku)));

CREATE UNIQUE INDEX uq_variants_combination
    ON product_variants (
        product_id,
        LOWER(BTRIM(COALESCE(color, ''))),
        LOWER(BTRIM(COALESCE(size, '')))
    );

CREATE INDEX idx_variants_product
    ON product_variants (product_id);

-- =========================================
-- 4. PRODUCT IMAGES
-- =========================================

CREATE TABLE product_images (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id BIGINT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    alt_text VARCHAR(200),
    display_order INTEGER NOT NULL DEFAULT 0,
    is_primary BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_images_product
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE,

    CONSTRAINT images_order_non_negative
        CHECK (display_order >= 0),

    CONSTRAINT images_url_not_empty
        CHECK (LENGTH(BTRIM(image_url)) > 0)
);

CREATE UNIQUE INDEX uq_product_primary_image
    ON product_images (product_id)
    WHERE is_primary = TRUE;

CREATE INDEX idx_images_product
    ON product_images (product_id);


COMMIT;