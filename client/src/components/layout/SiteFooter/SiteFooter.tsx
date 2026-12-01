import { Link} from "react-router-dom";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <Link className={styles.brand} to="/">
            Dama Shop
          </Link>
          <p>Thoughtful women's fashion for feeling like yourself.</p>
        </div>
        <div className={styles.links}>
          <Link to="/catalog">Catalog</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact us</Link>
        </div>
        <p className={styles.copyright}>
           &copy; Dama Shop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
