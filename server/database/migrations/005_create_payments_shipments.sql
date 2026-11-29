
BEGIN;

-- PAYMENTS
CREATE TABLE payments (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    order_id BIGINT NOT NULL,
    payment_method VARCHAR(40) NOT NULL,
    payment_status VARCHAR(30) NOT NULL DEFAULT 'pending',
    amount NUMERIC(12,2) NOT NULL,
    currency CHAR(3) NOT NULL DEFAULT 'CRC',
    provider VARCHAR(100),
    transaction_reference VARCHAR(150),
    proof_url VARCHAR(500),
    paid_at TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_payments_order
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE RESTRICT,

    CONSTRAINT payments_method_valid CHECK (
        payment_method IN (
            'sinpe',
            'bank_transfer',
            'cash_on_delivery',
            'card_gateway',
            'other'
        )
    ),

    CONSTRAINT payments_status_valid CHECK (
        payment_status IN (
            'pending',
            'submitted',
            'approved',
            'rejected',
            'cancelled',
            'refunded',
            'partially_refunded'
        )
    ),

    CONSTRAINT payments_amount_valid CHECK (amount > 0),
    CONSTRAINT payments_currency_valid CHECK (LENGTH(BTRIM(currency)) = 3)
);

CREATE INDEX idx_payments_order ON payments (order_id);
CREATE INDEX idx_payments_status ON payments (payment_status);


-- SHIPMENTS
CREATE TABLE shipments (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    order_id BIGINT NOT NULL,
    carrier VARCHAR(100),
    tracking_number VARCHAR(150),
    tracking_url VARCHAR(500),
    shipment_status VARCHAR(30) NOT NULL DEFAULT 'pending',
    carrier_cost NUMERIC(12,2) NOT NULL DEFAULT 0,
    shipped_at TIMESTAMPTZ,
    delivered_at TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_shipments_order
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE RESTRICT,

    CONSTRAINT shipments_status_valid CHECK (
        shipment_status IN (
            'pending',
            'preparing',
            'shipped',
            'in_transit',
            'delivered',
            'returned',
            'cancelled'
        )
    ),

    CONSTRAINT shipments_cost_valid CHECK (carrier_cost >= 0)
);

CREATE INDEX idx_shipments_order ON shipments (order_id);
CREATE INDEX idx_shipments_status ON shipments (shipment_status);
CREATE INDEX idx_shipments_tracking ON shipments (tracking_number);

COMMIT;
