
import { NavLink, Link } from "react-router-dom";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/" aria-label="Dama Shop home">
          <img
            src="/images/damalogo1.png"
            alt="Dama Shop"
            width={150}
            height={50}
          />
        </Link>
        <nav className={styles.navigation} aria-label="Main navigation">
           <NavLink to="/">Home</NavLink>
          <NavLink to="/catalog">Catalog</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}
