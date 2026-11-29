import Image from "next/image";
import Link from "next/link";
import styles from "./site-header.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} href="/" aria-label="Dama Shop home">
          <Image
            src="/images/damalogo1.webp"
            alt="Dama Shop"
            width={150}
            height={50}
            priority
          />
        </Link>
        <nav className={styles.navigation} aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/#categories">Categories</Link>
          <Link href="/#featured">Collection</Link>
          <a href="mailto:djdjosue220@gmail.com">Contact</a>
        </nav>
      </div>
    </header>
  );
}
