
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import type { Product } from "@/types/product";
import type { Category } from "@/types/category";
import { getProducts, getCategories } from "@/services/productService";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import styles from "./CatalogPage.module.css";

type SortOption = "featured" | "price-low" | "price-high" | "name";

function getStartingPrice(product: Product): number {
  if (product.variants.length === 0) return Infinity;

  return Math.min(...product.variants.map((variant) => variant.price));
}

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    Promise.all([getProducts(), getCategories()])
      .then(([productsData, categoriesData]) => {
        setProducts(productsData);
        setCategories(categoriesData);
      })
      .catch((error) => {
        console.error("Error loading catalog:", error);
        setLoadError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  const selectedCategory = searchParams.get("category") || "all";

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.categoryId === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.categoryName.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "price-low":
          return getStartingPrice(a) - getStartingPrice(b);
        case "price-high":
          return getStartingPrice(b) - getStartingPrice(a);
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return Number(b.isFeatured) - Number(a.isFeatured);
      }
    });
  }, [products, selectedCategory, search, sort]);

  function handleCategoryChange(categoryId: string) {
    if (categoryId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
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
          <button
            type="button"
            className={selectedCategory === "all" ? styles.activeCategory : ""}
            onClick={() => handleCategoryChange("all")}
          >
            All pieces
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={
                selectedCategory === category.id
                  ? styles.activeCategory
                  : ""
              }
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className={styles.resultsInfo}>
          <p>
            Showing <strong>{filteredProducts.length}</strong> pieces
          </p>
        </div>

        {loading ? (
          <p>Loading collection...</p>
        ) : loadError ? (
          <p>Unable to load the collection. Please try again later.</p>
        ) : filteredProducts.length > 0 ? (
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
