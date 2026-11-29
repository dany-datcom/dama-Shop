import Link from "next/link";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <Link className={styles.brand} href="/">
            Dama Shop
          </Link>
          <p>Thoughtful women&apos;s fashion for feeling like yourself.</p>
        </div>
        <div className={styles.links}>
          <Link href="/#categories">Categories</Link>
          <Link href="/#featured">Collection</Link>
          <a href="mailto:djdjosue220@gmail.com">Contact us</a>
        </div>
        <p className={styles.copyright}>© Dama Shop. All rights reserved.</p>
      </div>
    </footer>
  );
}
