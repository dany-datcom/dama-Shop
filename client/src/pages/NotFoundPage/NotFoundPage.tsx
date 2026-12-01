import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <main className={styles.notFound}>
      <p className={styles.eyebrow}>OOPS! SOMETHING WENT WRONG</p>

      <span className={styles.errorCode}>404</span>

      <h1>This page wandered off.</h1>

      <p className={styles.description}>
        The page you are looking for may have been moved or no longer exists.
        But there are still beautiful things waiting to be discovered.
      </p>

      <Link to="/" className={styles.homeButton}>
        Back to homepage
      </Link>

      <Link to="/catalog" className={styles.catalogLink}>
        Explore our collection
      </Link>
    </main>
  );
}
