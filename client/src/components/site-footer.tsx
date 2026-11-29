
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <a className={styles.brand} href="/">
            Dama Shop
          </a>
          <p>Thoughtful women&apos;s fashion for feeling like yourself.</p>
        </div>
        <div className={styles.links}>
          <a href="/#categories">Categories</a>
          <a href="/#featured">Collection</a>
          <a href="mailto:djdjosue220@gmail.com">Contact us</a>
        </div>
        <p className={styles.copyright}>
          © Dama Shop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
