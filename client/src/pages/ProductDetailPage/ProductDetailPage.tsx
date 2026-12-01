
import { useState } from "react";
import { Link } from "react-router-dom";

import { mockProduct } from "@/data/mockProduct";
import styles from "./ProductDetailPage.module.css";

export default function ProductDetailPage() {
  const [selectedColor, setSelectedColor] = useState(
    mockProduct.colors[0].name,
  );
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  return (
    <main className={styles.productPage}>
      <div className={styles.breadcrumb}>
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/catalog">Collection</Link>
        <span>/</span>
        <span>{mockProduct.name}</span>
      </div>

      <section className={styles.productLayout}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <img src={mockProduct.image} alt={mockProduct.name} />
          </div>
          <p className={styles.imageCaption}>
            Thoughtfully selected for your everyday wardrobe
          </p>
        </div>

        <div className={styles.productInfo}>
          <p className={styles.category}>{mockProduct.category}</p>

          <h1>{mockProduct.name}</h1>

          <p className={styles.price}>
            ${mockProduct.price.toFixed(2)}
          </p>

          <div className={styles.divider} />

          <p className={styles.description}>
            {mockProduct.description}
          </p>

          <div className={styles.optionGroup}>
            <div className={styles.optionHeading}>
              <span>Color</span>
              <span>{selectedColor}</span>
            </div>

            <div className={styles.colors}>
              {mockProduct.colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  className={`${styles.colorOption} ${
                    selectedColor === color.name ? styles.selectedColor : ""
                  }`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => setSelectedColor(color.name)}
                  aria-label={color.name}
                  aria-pressed={selectedColor === color.name}
                />
              ))}
            </div>
          </div>

          <div className={styles.optionGroup}>
            <div className={styles.optionHeading}>
              <span>Size</span>
              <span>{selectedSize || "Select a size"}</span>
            </div>

            <div className={styles.sizes}>
              {mockProduct.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={
                    selectedSize === size ? styles.selectedSize : ""
                  }
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.optionGroup}>
            <div className={styles.optionHeading}>
              <span>Quantity</span>
              <span>{mockProduct.stock} available</span>
            </div>

            <div className={styles.quantity}>
              <button
                type="button"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((current) =>
                    Math.min(mockProduct.stock, current + 1),
                  )
                }
                aria-label="Increase quantity"
                disabled={quantity >= mockProduct.stock}
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className={styles.addButton}
            disabled={!selectedSize}
            onClick={() => window.alert("Shopping bag coming soon!")}
          >
            {selectedSize ? "Add to bag" : "Select a size"}
          </button>

          <p className={styles.stockMessage}>
            {mockProduct.stock > 0
              ? "In stock and ready to make yours."
              : "Currently unavailable."}
          </p>

          <div className={styles.details}>
            <h2>Product details</h2>
            <p>Material: {mockProduct.material}</p>
            <p>Designed for comfort, made to last.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
