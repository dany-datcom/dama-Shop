
import type { Product} from "@/types/product";
import { Link } from "react-router-dom";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }: { product: Product }) {
  const primaryImage =
    product.images.find((image) => image.isPrimary) ??
    product.images[0];

  const startingPrice = product.variants.length
    ? Math.min(...product.variants.map((variant) => variant.price))
    : null;

  return (
    <article className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.productLink}>
        <div className={styles.image}>
          {primaryImage && (
            <img
              src={`/${primaryImage.imageUrl}`}
              alt={primaryImage.altText ?? product.name}
            />
          )}
        </div>

        <div className={styles.details}>
          <p className={styles.category}>{product.categoryName}</p>
          <h3>{product.name}</h3>
          <p className={styles.price}>
            {startingPrice !== null
              ? `$${startingPrice.toFixed(2)}`
              : "Unavailable"}
          </p>
        </div>
      </Link>
    </article>
  );
}