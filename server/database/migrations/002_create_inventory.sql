
BEGIN;

CREATE TABLE inventory_movements (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    variant_id BIGINT NOT NULL,

    movement_type VARCHAR(30) NOT NULL,

    quantity INTEGER NOT NULL,

    stock_before INTEGER NOT NULL,

    stock_after INTEGER NOT NULL,

    reason TEXT NOT NULL,

    performed_by VARCHAR(120),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_inventory_variant
        FOREIGN KEY (variant_id)
        REFERENCES product_variants(id)
        ON DELETE RESTRICT,

    CONSTRAINT inventory_movement_type_valid
        CHECK (
            movement_type IN (
                'entry',
                'sale',
                'adjustment',
                'return'
            )
        ),

    CONSTRAINT inventory_quantity_not_zero
        CHECK (quantity <> 0),

    CONSTRAINT inventory_stock_before_valid
        CHECK (stock_before >= 0),

    CONSTRAINT inventory_stock_after_valid
        CHECK (stock_after >= 0),

    CONSTRAINT inventory_stock_consistency
        CHECK (stock_after = stock_before + quantity),

    CONSTRAINT inventory_reason_not_empty
        CHECK (LENGTH(BTRIM(reason)) > 0),

    CONSTRAINT inventory_movement_direction
        CHECK (
            (movement_type IN ('entry', 'return') AND quantity > 0)
            OR
            (movement_type = 'sale' AND quantity < 0)
            OR
            (movement_type = 'adjustment')
        )
);

CREATE INDEX idx_inventory_variant
    ON inventory_movements (variant_id);

CREATE INDEX idx_inventory_created_at
    ON inventory_movements (created_at DESC);

CREATE INDEX idx_inventory_movement_type
    ON inventory_movements (movement_type);

COMMIT;
