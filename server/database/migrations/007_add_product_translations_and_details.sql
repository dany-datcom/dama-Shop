BEGIN;

ALTER TABLE products
ADD COLUMN name_es VARCHAR(150),
ADD COLUMN description_es TEXT,
ADD COLUMN material VARCHAR(100),
ADD COLUMN rating NUMERIC(2,1);

ALTER TABLE products
ADD CONSTRAINT products_rating_valid
CHECK (rating IS NULL OR (rating >= 0 AND rating <= 5));

COMMIT;