INSERT INTO categories (
    name,
    slug,
    description,
    name_es,
    description_es
)
VALUES
    (
        'Blouses',
        'blouses',
        'Casual and elegant blouses.',
        'Blusas',
        'Blusas casuales y elegantes.'
    ),
    (
        'Pajamas',
        'pijamas',
        'Pajamas and sleepwear.',
        'Pijamas',
        'Pijamas y ropa para dormir.'
    ),
    (
        'Pants',
        'pants',
        'Casual and formal pants.',
        'Pantalones',
        'Pantalones casuales y formales.'
    ),
    (
        'Coats',
        'coat',
        'Coats and outerwear.',
        'Abrigos',
        'Abrigos y prendas exteriores.'
    ),
    (
        'Sportswear',
        'sport',
        'Sportswear and activewear.',
        'Ropa deportiva',
        'Prendas para deporte y actividad física.'
    ),
    (
        'Shoes',
        'shoes',
        'Footwear for different occasions.',
        'Zapatos',
        'Calzado para diferentes ocasiones.'
    ),
    (
        'Accessories',
        'accessories',
        'Fashion accessories and complements.',
        'Accesorios',
        'Accesorios y complementos de moda.'
    )
ON CONFLICT ((LOWER(BTRIM(slug))))
DO UPDATE SET
    name = EXCLUDED.name,
    description = EXCLUDED.description,
    name_es = EXCLUDED.name_es,
    description_es = EXCLUDED.description_es,
    is_active = TRUE,
    updated_at = NOW();