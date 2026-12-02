import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import type { Product } from "@/types/product";
import { getProductById } from "@/services/productService";
import styles from "./ProductDetailPage.module.css";

const colorAliases: Record<string, string> = {
  golden: "#d4af37",
  "light blue": "#add8e6",
};

function getColorValue(color: string): string {
  return colorAliases[color.toLowerCase()] ?? color;
}

function getImageUrl(imageUrl: string): string {
  if (/^https?:\/\//i.test(imageUrl)) {
    return imageUrl;
  }

  return `/${imageUrl.replace(/^\/+/, "")}`;
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loadError, setLoadError] = useState<{ id: string; message: string } | null>(
    null,
  );
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantityState, setQuantityState] = useState<{
    productId: string;
    variantId: number;
    quantity: number;
  } | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    let active = true;

    getProductById(id)
      .then((productData) => {
        if (active) {
          setProduct(productData);
        }
      })
      .catch((error: unknown) => {
        console.error("Error loading product:", error);

        if (active) {
          setLoadError({
            id,
            message:
              error instanceof Error && error.message === "Product not found."
                ? "Product not found."
                : "Unable to load this product. Please try again later.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (!id) {
    return (
      <main className={styles.productPage}>
        <p>Product not found.</p>
        <Link to="/catalog">Return to collection</Link>
      </main>
    );
  }

  if (product?.id !== id) {
    const error = loadError?.id === id ? loadError.message : null;

    return (
      <main className={styles.productPage}>
        {error ? (
          <>
            <p>{error}</p>
            <Link to="/catalog">Return to collection</Link>
          </>
        ) : (
          <p>Loading product...</p>
        )}
      </main>
    );
  }

  const colors = [
    ...new Set(
      product.variants
        .map((variant) => variant.color)
        .filter((color): color is string => Boolean(color)),
    ),
  ];
  const currentColor = colors.includes(selectedColor)
    ? selectedColor
    : colors[0] ?? "";
  const colorVariants = product.variants.filter(
    (variant) => colors.length === 0 || variant.color === currentColor,
  );
  const sizes = [
    ...new Set(
      colorVariants
        .map((variant) => variant.size)
        .filter((size): size is string => Boolean(size)),
    ),
  ];
  const currentSize = sizes.includes(selectedSize) ? selectedSize : "";
  const hasVariants = product.variants.length > 0;
  const selectedVariant = colorVariants.find(
    (variant) => sizes.length === 0 || variant.size === currentSize,
  );
  const currentQuantity =
    selectedVariant &&
    quantityState?.productId === product.id &&
    quantityState.variantId === selectedVariant.id
      ? quantityState.quantity
      : 1;
  const primaryImage =
    product.images.find((image) => image.isPrimary) ?? product.images[0];
  const displayedPrice = selectedVariant
    ? selectedVariant.price
    : colorVariants.length > 0
      ? Math.min(...colorVariants.map((variant) => variant.price))
      : null;

  return (
    <main className={styles.productPage}>
      <div className={styles.breadcrumb}>
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/catalog">Collection</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className={styles.productLayout}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            {primaryImage && (
              <img
                src={getImageUrl(primaryImage.imageUrl)}
                alt={primaryImage.altText ?? product.name}
              />
            )}
          </div>
          <p className={styles.imageCaption}>
            Thoughtfully selected for your everyday wardrobe
          </p>
        </div>

        <div className={styles.productInfo}>
          <p className={styles.category}>{product.categoryName}</p>

          <h1>{product.name}</h1>

          {displayedPrice !== null && (
            <p className={styles.price}>
              {selectedVariant ? "" : "From "}${displayedPrice.toFixed(2)}
            </p>
          )}

          <div className={styles.divider} />

          {product.description && (
            <p className={styles.description}>{product.description}</p>
          )}

          {colors.length > 0 && (
            <div className={styles.optionGroup}>
              <div className={styles.optionHeading}>
                <span>Color</span>
                <span>{currentColor}</span>
              </div>

              <div className={styles.colors}>
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`${styles.colorOption} ${
                      currentColor === color ? styles.selectedColor : ""
                    }`}
                    style={{ backgroundColor: getColorValue(color) }}
                    onClick={() => {
                      setSelectedColor(color);
                      setSelectedSize("");
                    }}
                    aria-label={color}
                    aria-pressed={currentColor === color}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}

          {sizes.length > 0 && (
            <div className={styles.optionGroup}>
              <div className={styles.optionHeading}>
                <span>Size</span>
                <span>{currentSize || "Select a size"}</span>
              </div>

              <div className={styles.sizes}>
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={
                      currentSize === size ? styles.selectedSize : ""
                    }
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={currentSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className={styles.optionGroup}>
            <div className={styles.optionHeading}>
              <span>Quantity</span>
              <span>
                {selectedVariant
                  ? `${selectedVariant.stock} available`
                  : hasVariants
                    ? "Choose options"
                    : "Unavailable"}
              </span>
            </div>

            <div className={styles.quantity}>
              <button
                type="button"
                onClick={() => {
                  if (!selectedVariant) {
                    return;
                  }

                  setQuantityState({
                    productId: product.id,
                    variantId: selectedVariant.id,
                    quantity: Math.max(1, currentQuantity - 1),
                  });
                }}
                aria-label="Decrease quantity"
                disabled={!selectedVariant || currentQuantity <= 1}
              >
                −
              </button>

              <span>{currentQuantity}</span>

              <button
                type="button"
                onClick={() => {
                  if (!selectedVariant) {
                    return;
                  }

                  setQuantityState({
                    productId: product.id,
                    variantId: selectedVariant.id,
                    quantity: Math.min(
                      selectedVariant.stock,
                      currentQuantity + 1,
                    ),
                  });
                }}
                aria-label="Increase quantity"
                disabled={
                  !selectedVariant ||
                  currentQuantity >= selectedVariant.stock
                }
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className={styles.addButton}
            disabled={!selectedVariant || selectedVariant.stock <= 0}
            onClick={() => window.alert("Shopping bag coming soon!")}
          >
            {!hasVariants
              ? "Currently unavailable"
              : !selectedVariant
                ? "Select options"
              : selectedVariant.stock > 0
                ? "Add to bag"
                : "Currently unavailable"}
          </button>

          <p className={styles.stockMessage}>
            {!hasVariants
              ? "Currently unavailable."
              : selectedVariant
                ? selectedVariant.stock > 0
                  ? "In stock and ready to make yours."
                  : "Currently unavailable."
                : "Select your options to check availability."}
          </p>

          {(product.material || product.descriptionEs) && (
            <div className={styles.details}>
              <h2>Product details</h2>
              {product.material && <p>Material: {product.material}</p>}
              {product.descriptionEs && <p>{product.descriptionEs}</p>}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
