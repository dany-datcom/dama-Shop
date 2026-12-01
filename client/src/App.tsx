export { default } from "@/pages/HomePage/HomePage";

/*import productData from "@/data/products.json";
import ProductCard from "@/components/product-card";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import styles from "./page.module.css";

const categories = [
  { name: "Blouses", slug: "blouses" },
  { name: "Pijamas", slug: "pijamas" },
  { name: "Accessories", slug: "accessories" },
];

const featuredProducts = productData.products
  .filter((product) => product.featured)
  .slice(0, 6);

export default function App() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Thoughtful style, made for you</p>
            <h1 id="hero-title">Find your own kind of beautiful.</h1>
            <p className={styles.heroDescription}>
              Discover comfortable, carefully chosen pieces that make everyday
              dressing feel special.
            </p>
            <a className={styles.primaryButton} href="#featured">
              Explore the collection
            </a>
          </div>

          <div className={styles.heroImage}>
            <img
              src="/images/elegant.webp"
              alt="Elegant Dama Shop outfit"
            />
            <span className={styles.imageNote}>New season, new favorites</span>
          </div>
        </section>

        <section
          className={styles.categoriesSection}
          id="categories"
          aria-labelledby="categories-title"
        >
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>Browse by category</p>
            <h2 id="categories-title">A little something for every day</h2>
          </div>

          <div className={styles.categoriesGrid}>
            {categories.map((category) => {
              const product = productData.products.find(
                (item) => item.category === category.slug,
              );

              if (!product) return null;

              return (
                <a
                  className={styles.categoryCard}
                  href="#featured"
                  key={category.slug}
                >
                  <div className={styles.categoryImage}>
                    <img src={`/${product.image}`} alt="" />
                  </div>
                  <span>{category.name}</span>
                  <span className={styles.categoryArrow} aria-hidden="true">
                    →
                  </span>
                </a>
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
            <p className={styles.eyebrow}>Selected for you</p>
            <h2 id="featured-title">Customer favorites</h2>
            <p>Pieces to feel good in, season after season.</p>
          </div>

          <div className={styles.productsGrid}>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className={styles.quoteSection} aria-label="Customer review">
          <p className={styles.eyebrow}>Kind words</p>
          <blockquote>
            “The quality exceeded my expectations. I feel confident and elegant.”
          </blockquote>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
*/