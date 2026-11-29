
BEGIN;

WITH source_products (
    source_id,
    name,
    name_es,
    slug,
    description,
    description_es,
    category_slug,
    price,
    color,
    sizes,
    material,
    rating,
    stock,
    is_featured,
    image_url
) AS (
    VALUES
    (1, 'Red Blouse', 'Blusa roja', 'red-blouse-001', 'Fresh red blouse with elegant design', 'Blusa roja fresca con un diseño elegante.', 'blouses', 25.99, 'Red', ARRAY['S','M','L'], 'Cotton', 4.5, 15, TRUE, 'images/products/blouse1.webp'),
    (2, 'Black and White Blouse', 'Blusa blanca y negra', 'black-white-blouse-002', 'Elegant natural blouse with contrast details', 'Blusa elegante con detalles en contraste.', 'blouses', 30.99, 'White', ARRAY['S','M'], 'Silk', 4.8, 8, TRUE, 'images/products/blouse2.webp'),
    (3, 'Gray Comfort Blouse', 'Blusa gris cómoda', 'gray-comfort-blouse-003', 'Warm and comfortable blouse for everyday wear', 'Blusa cálida y cómoda para uso diario.', 'blouses', 25.99, 'Gray', ARRAY['M','L','XL'], 'Wool', 4.3, 12, TRUE, 'images/products/blouse3.webp'),
    (4, 'Pink Blouse', 'Blusa rosada', 'pink-blouse-004', 'Fresh pink blouse with modern cut', 'Blusa rosada fresca con corte moderno.', 'blouses', 30.99, 'Pink', ARRAY['S','M','L'], 'Cotton', 4.6, 20, TRUE, 'images/products/blouse4.webp'),
    (5, 'Elegant Blouse', 'Blusa elegante', 'elegant-blouse-005', 'Elegant blouse for special occasions', 'Blusa elegante para ocasiones especiales.', 'blouses', 28.99, 'White', ARRAY['XS','S','M'], 'Silk', 4.9, 6, TRUE, 'images/products/blouse5.webp'),
    (6, 'Blue Blouse', 'Blusa azul', 'blue-blouse-006', 'Blue fresh blouse with summer style', 'Blusa azul fresca con estilo veraniego.', 'blouses', 27.99, 'Blue', ARRAY['M','L'], 'Linen', 4.4, 18, TRUE, 'images/products/blouse6.webp'),

    (7, 'Green Pijama', 'Pijama verde', 'green-pijama-007', 'Comfortable pijama set for relaxing nights', 'Conjunto de pijama cómodo para noches de descanso.', 'pijamas', 19.99, 'Green', ARRAY['S','M','L','XL'], 'Cotton', 4.7, 25, TRUE, 'images/products/pijama1.webp'),
    (8, 'Brown Pijama', 'Pijama café', 'brown-pijama-008', 'Comfortable pijama set in warm brown color', 'Conjunto de pijama cómodo en tono café.', 'pijamas', 19.99, 'Brown', ARRAY['S','M'], 'Cotton', 4.5, 22, TRUE, 'images/products/pijama2.webp'),
    (9, 'Light Blue Pijama', 'Pijama celeste', 'light-blue-pijama-009', 'Comfortable pijama set in light blue', 'Conjunto de pijama cómodo en color celeste.', 'pijamas', 19.99, 'Blue', ARRAY['M','L','XL'], 'Cotton', 4.6, 30, TRUE, 'images/products/pijama3.webp'),

    (10, 'White Pants', 'Pantalón blanco', 'white-pants-010', 'Elegant white pants for formal occasions', 'Pantalón blanco elegante para ocasiones formales.', 'pants', 45.99, 'White', ARRAY['S','M','L'], 'Polyester', 4.2, 10, FALSE, 'images/products/pant.webp'),
    (11, 'Beige Coat', 'Abrigo beige', 'beige-coat-011', 'Warm coat for cold weather', 'Abrigo cálido para clima frío.', 'coat', 28.99, 'Beige', ARRAY['M','L'], 'Wool', 4.8, 7, FALSE, 'images/products/coat1.webp'),
    (12, 'Sport Set', 'Conjunto deportivo', 'sport-set-012', 'Fresh set for gym and sports activities', 'Conjunto cómodo para el gimnasio y actividades deportivas.', 'sport', 35.99, 'White', ARRAY['S','M','L'], 'Polyester', 4.3, 15, FALSE, 'images/products/sportset.webp'),

    (13, 'Black Shoes', 'Zapatos negros', 'black-shoes-013', 'Elegant black shoes for formal events', 'Zapatos negros elegantes para eventos formales.', 'shoes', 45.99, 'Black', ARRAY['7','8','9'], 'Leather', 4.7, 14, FALSE, 'images/products/shoes1.webp'),
    (14, 'Golden Shoes', 'Zapatos dorados', 'golden-shoes-014', 'Elegant night shoes with golden details', 'Zapatos elegantes para la noche con detalles dorados.', 'shoes', 35.99, 'Golden', ARRAY['6','7','8'], 'Synthetic', 4.5, 9, FALSE, 'images/products/shoes2.webp'),
    (15, 'Beige Sandals', 'Sandalias beige', 'beige-sandals-015', 'Fresh sandals for summer days', 'Sandalias frescas para los días de verano.', 'shoes', 35.99, 'Beige', ARRAY['6','7','8','9'], 'Leather', 4.4, 20, FALSE, 'images/products/sandals1.webp'),

    (16, 'Silver Ring', 'Anillo plateado', 'silver-ring-016', 'Elegant silver ring with modern design', 'Anillo plateado elegante con diseño moderno.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver', 4.9, 30, FALSE, 'images/products/ring2.webp'),
    (17, 'Diamond Ring', 'Anillo con diamante', 'diamond-ring-017', 'Luxury diamond ring for special occasions', 'Anillo de lujo con diamante para ocasiones especiales.', 'accessories', 45.99, 'Silver', ARRAY['6','7','8'], 'Sterling Silver with Diamond', 4.9, 5, FALSE, 'images/products/ring3.webp'),
    (18, 'Pearl Ring', 'Anillo con perla', 'pearl-ring-018', 'Elegant pearl ring with classic design', 'Anillo elegante con perla y diseño clásico.', 'accessories', 39.99, 'Silver', ARRAY['7','8'], 'Silver with Pearl', 4.7, 12, FALSE, 'images/products/ring4.webp'),
    (19, 'Silver Ring', 'Anillo plateado', 'silver-ring-019', 'Elegant silver ring with geometric pattern', 'Anillo plateado elegante con patrón geométrico.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver', 4.6, 25, FALSE, 'images/products/ring5.webp'),
    (20, 'Silver Ring', 'Anillo plateado', 'silver-ring-020', 'Elegant silver ring with minimalist design', 'Anillo plateado elegante con diseño minimalista.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver', 4.8, 18, FALSE, 'images/products/ring6.webp'),
    (21, 'Silver Ring', 'Anillo plateado', 'silver-ring-021', 'Elegant silver ring with floral pattern', 'Anillo plateado elegante con diseño floral.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver', 4.5, 22, FALSE, 'images/products/ring7.webp'),
    (22, 'Silver Ring', 'Anillo plateado', 'silver-ring-022', 'Elegant silver ring with vintage design', 'Anillo plateado elegante con diseño vintage.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver', 4.7, 16, FALSE, 'images/products/ring8.webp'),
    (23, 'Silver Ring', 'Anillo plateado', 'silver-ring-023', 'Elegant silver ring with contemporary style', 'Anillo plateado elegante de estilo contemporáneo.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver', 4.4, 28, FALSE, 'images/products/ring9.webp'),

    (24, 'Silver Jewelry Set', 'Juego de joyería plateada', 'silver-jewelry-set-024', 'Elegant set of jewelry with matching pieces', 'Elegante juego de joyería con piezas a juego.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver', 4.8, 10, FALSE, 'images/products/ring-earring2.webp'),
    (25, 'Silver Jewelry Set', 'Juego de joyería con perlas', 'silver-jewelry-set-025', 'Elegant set of jewelry with pearl accents', 'Elegante juego de joyería con detalles de perlas.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver with Pearls', 4.9, 8, FALSE, 'images/products/ring-earring3.webp'),
    (26, 'Silver Jewelry Set', 'Juego de joyería con cristales', 'silver-jewelry-set-026', 'Elegant set of jewelry with crystal details', 'Elegante juego de joyería con detalles de cristales.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver with Crystals', 4.6, 15, FALSE, 'images/products/ring-earring4.webp'),
    (27, 'Silver Jewelry Set', 'Juego de joyería plateada', 'silver-jewelry-set-027', 'Elegant set of jewelry with geometric design', 'Elegante juego de joyería con diseño geométrico.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver', 4.7, 12, FALSE, 'images/products/ring-earring5.webp'),
    (28, 'Silver Jewelry Set', 'Juego de joyería plateada', 'silver-jewelry-set-028', 'Elegant set of jewelry for special occasions', 'Elegante juego de joyería para ocasiones especiales.', 'accessories', 35.99, 'Silver', ARRAY['Adjustable'], 'Sterling Silver', 4.8, 7, FALSE, 'images/products/ring-earring6.webp')
),

upserted_products AS (
    INSERT INTO products (
        category_id,
        name,
        slug,
        description,
        name_es,
        description_es,
        material,
        rating,
        is_featured
    )
    SELECT
        c.id,
        sp.name,
        sp.slug,
        sp.description,
        sp.name_es,
        sp.description_es,
        sp.material,
        sp.rating,
        sp.is_featured
    FROM source_products sp
    JOIN categories c ON c.slug = sp.category_slug

    ON CONFLICT ((LOWER(BTRIM(slug))))
    DO UPDATE SET
        category_id = EXCLUDED.category_id,
        name = EXCLUDED.name,
        description = EXCLUDED.description,
        name_es = EXCLUDED.name_es,
        description_es = EXCLUDED.description_es,
        material = EXCLUDED.material,
        rating = EXCLUDED.rating,
        is_featured = EXCLUDED.is_featured,
        updated_at = NOW()

    RETURNING id, slug
),

inserted_variants AS (
    INSERT INTO product_variants (
        product_id,
        sku,
        color,
        size,
        price,
        stock
    )
    SELECT
        p.id,
        'DAMA-' || LPAD(sp.source_id::TEXT, 3, '0') || '-' ||
            UPPER(REGEXP_REPLACE(sp.color, '[^A-Za-z0-9]+', '-', 'g')) || '-' ||
            UPPER(REGEXP_REPLACE(v.size, '[^A-Za-z0-9]+', '-', 'g')),
        sp.color,
        v.size,
        sp.price,
        (sp.stock / CARDINALITY(sp.sizes)) +
            CASE
                WHEN v.position <= (sp.stock % CARDINALITY(sp.sizes))
                THEN 1
                ELSE 0
            END
    FROM source_products sp
    JOIN upserted_products p ON p.slug = sp.slug
    CROSS JOIN LATERAL UNNEST(sp.sizes)
        WITH ORDINALITY AS v(size, position)

    ON CONFLICT DO NOTHING

    RETURNING id, stock
),

inserted_movements AS (
    INSERT INTO inventory_movements (
        variant_id,
        movement_type,
        quantity,
        stock_before,
        stock_after,
        reason,
        performed_by
    )
    SELECT
        id,
        'entry',
        stock,
        0,
        stock,
        'Initial stock imported from products.json',
        'System seed'
    FROM inserted_variants
    WHERE stock > 0
    RETURNING id
),

inserted_images AS (
    INSERT INTO product_images (
        product_id,
        image_url,
        alt_text,
        display_order,
        is_primary
    )
    SELECT
        p.id,
        sp.image_url,
        sp.name,
        0,
        TRUE
    FROM source_products sp
    JOIN upserted_products p ON p.slug = sp.slug
    WHERE NOT EXISTS (
        SELECT 1
        FROM product_images pi
        WHERE pi.product_id = p.id
          AND pi.image_url = sp.image_url
    )
    RETURNING id
)

SELECT
    (SELECT COUNT(*) FROM upserted_products) AS products_processed,
    (SELECT COUNT(*) FROM inserted_variants) AS variants_inserted,
    (SELECT COUNT(*) FROM inserted_movements) AS inventory_movements_inserted,
    (SELECT COUNT(*) FROM inserted_images) AS images_inserted;

COMMIT;
