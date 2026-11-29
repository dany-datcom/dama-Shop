
BEGIN;

-- =========================================
-- 1. CUSTOMERS
-- =========================================

CREATE TABLE customers (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100),

    email VARCHAR(255),
    phone VARCHAR(30),

    is_registered BOOLEAN NOT NULL DEFAULT FALSE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT customers_first_name_not_empty
        CHECK (LENGTH(BTRIM(first_name)) > 0),

    CONSTRAINT customers_email_not_empty
        CHECK (email IS NULL OR LENGTH(BTRIM(email)) > 0)
);

-- Evita correos duplicados entre clientes
-- que tengan correo registrado.
CREATE UNIQUE INDEX uq_customers_email
    ON customers (LOWER(BTRIM(email)))
    WHERE email IS NOT NULL;


-- =========================================
-- 2. CUSTOMER ADDRESSES
-- =========================================

CREATE TABLE customer_addresses (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    customer_id BIGINT NOT NULL,

    address_name VARCHAR(80),

    province VARCHAR(100) NOT NULL,
    canton VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,

    exact_address TEXT NOT NULL,
    additional_instructions TEXT,

    is_default BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_addresses_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(id)
        ON DELETE RESTRICT,

    CONSTRAINT addresses_province_not_empty
        CHECK (LENGTH(BTRIM(province)) > 0),

    CONSTRAINT addresses_canton_not_empty
        CHECK (LENGTH(BTRIM(canton)) > 0),

    CONSTRAINT addresses_district_not_empty
        CHECK (LENGTH(BTRIM(district)) > 0),

    CONSTRAINT addresses_exact_address_not_empty
        CHECK (LENGTH(BTRIM(exact_address)) > 0)
);

-- Cada cliente puede tener varias direcciones,
-- pero solamente una dirección predeterminada.
CREATE UNIQUE INDEX uq_customer_default_address
    ON customer_addresses (customer_id)
    WHERE is_default = TRUE;

CREATE INDEX idx_customer_addresses_customer
    ON customer_addresses (customer_id);

COMMIT;
