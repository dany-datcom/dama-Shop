
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@/types/product";
import { getProducts } from "@/services/productService";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import styles from "./HomePage.module.css";

 const categories = [
  { name: "Blouses", categoryId: "1" },
  { name: "Pajamas", categoryId: "2" },
  { name: "Accessories", categoryId: "7" },
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((error) => console.error("Error loading products:", error));
  }, []);

  const featuredProducts = products.filter(
    (product) => product.isFeatured,
  );

  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>A LITTLE BEAUTY IN EVERY DAY</p>
          <h1 id="hero-title">Discover your own kind of beautiful.</h1>
          <p className={styles.heroDescription}>
            Thoughtfully selected pieces designed to bring comfort,
            confidence, and a little elegance into your everyday life.
          </p>
          <Link className={styles.primaryButton} to="/catalog">
            Explore the collection
            <span aria-hidden="true">→</span>
          </Link>
          <p className={styles.heroNote}>Find pieces that feel like you.</p>
        </div>

        <div className={styles.heroImage}>
          <img
            src="/images/elegant.webp"
            alt="Elegant fashion inspiration from Dama Shop"
          />
          <span className={styles.imageNote}>
            STYLE THAT FEELS LIKE YOU
          </span>
        </div>
      </section>

      <section
        className={styles.categoriesSection}
        id="categories"
        aria-labelledby="categories-title"
      >
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>EXPLORE OUR WORLD</p>
          <h2 id="categories-title">Something lovely for every day.</h2>
          <p>
            Discover the pieces that make your everyday style special.
          </p>
        </div>

        <div className={styles.categoriesGrid}>
          {categories.map((category) => {
           const product = products.find(
  (item) => item.categoryId === category.categoryId,
);

            const image =
              product?.images.find((item) => item.isPrimary) ??
              product?.images[0];

            if (!product || !image) return null;

            return (
              <Link
                className={styles.categoryCard}
                to={`/catalog?category=${category.categoryId}`}
                key={category.categoryId}
              >
                <div className={styles.categoryImage}>
                  <img src={`/${image.imageUrl}`} alt="" />
                  <span className={styles.categoryArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>
                <span className={styles.categoryName}>{category.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section
        className={styles.featuredSection}
        id="featured"
        aria-labelledby="featured-title"
      >
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>SELECTED WITH LOVE</p>
          <h2 id="featured-title">Customer favorites.</h2>
          <p>
            Thoughtful pieces to love, wear, and enjoy season after season.
          </p>
        </div>

        <div className={styles.productsGrid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className={styles.collectionLink}>
          <Link to="/catalog">
            Discover all pieces <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className={styles.quoteSection} aria-label="Our philosophy">
        <p className={styles.eyebrow}>THE DAMA PHILOSOPHY</p>
        <blockquote>
          "Elegance is not about being noticed. It is about being remembered."
        </blockquote>
        <span className={styles.quoteDecoration} aria-hidden="true">
          ✳
        </span>
      </section>
    </main>
  );
}
