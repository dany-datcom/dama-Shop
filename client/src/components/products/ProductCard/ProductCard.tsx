
import productData from "@/data/products.json";
import { Link } from "react-router-dom";
import styles from "./ProductCard.module.css";

type Product = (typeof productData.products)[number];

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.productLink}>
        <div className={styles.image}>
          <img
            src={`/${product.image}`}
            alt={product.name}
          />
        </div>

        <div className={styles.details}>
          <p className={styles.category}>{product.category}</p>
          <h3>{product.name}</h3>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
        </div>
      </Link>
    </article>
  );
}
