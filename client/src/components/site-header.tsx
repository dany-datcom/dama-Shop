
import styles from "./site-header.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.logo} href="/" aria-label="Dama Shop home">
          <img
            src="/images/damalogo1.webp"
            alt="Dama Shop"
            width={150}
            height={50}
          />
        </a>
        <nav className={styles.navigation} aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="/#categories">Categories</a>
          <a href="/#featured">Collection</a>
          <a href="mailto:djdjosue220@gmail.com">Contact</a>
        </nav>
      </div>
    </header>
  );
}
