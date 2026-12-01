
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import productData from "@/data/products.json";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import styles from "./CatalogPage.module.css";

const categories = [
  { label: "All pieces", value: "all" },
  { label: "Blouses", value: "blouses" },
  { label: "Pijamas", value: "pijamas" },
  { label: "Accessories", value: "accessories" },
];

type SortOption = "featured" | "price-low" | "price-high" | "name";

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");

  const selectedCategory = searchParams.get("category") || "all";

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const filtered = productData.products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });
  }, [selectedCategory, search, sort]);

  function handleCategoryChange(category: string) {
    if (category === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  }

  return (
    <main className={styles.catalog}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>Discover your style</p>
        <h1>Our Collection</h1>
        <p>
          Thoughtfully selected pieces to make every day feel a little more
          special.
        </p>
      </header>

      <section className={styles.content} aria-label="Product collection">
        <div className={styles.toolbar}>
          <div className={styles.search}>
            <input
              type="search"
              placeholder="Search products..."
              aria-label="Search products"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <label className={styles.sort}>
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as SortOption)
              }
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to high</option>
              <option value="price-high">Price: High to low</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>

        <div className={styles.categoryFilters}>
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              className={
                selectedCategory === category.value ? styles.activeCategory : ""
              }
              onClick={() => handleCategoryChange(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className={styles.resultsInfo}>
          <p>
            Showing <strong>{filteredProducts.length}</strong> pieces
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className={styles.productsGrid}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h2>No pieces found</h2>
            <p>Try another search or choose a different category.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSearchParams({});
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
