import { Link } from "react-router-dom";
import styles from "./AboutPage.module.css";

export default function AboutPage() {
  return (
    <main className={styles.about}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>OUR STORY</p>
          <h1>Style is personal.<br />So is our story.</h1>
          <p className={styles.heroDescription}>
            We believe that the little things make everyday life beautiful.
            Dama Shop was created to bring together timeless pieces that make
            you feel confident, comfortable, and uniquely yourself.
          </p>
        </div>

        <div className={styles.heroImage}>
          <img src="/images/elegant.webp" alt="Elegant fashion collection" />
        </div>
      </section>

      <section className={styles.story}>
        <div className={styles.storyImage}>
          <img src="/images/elegant.webp" alt="A detail from the Dama Shop collection" />
        </div>

        <div className={styles.storyContent}>
          <p className={styles.eyebrow}>THE IDEA BEHIND DAMA</p>
          <h2>More than what you wear.</h2>
          <p>
            Dama Shop is about finding beauty in simplicity. We believe fashion
            should feel effortless, thoughtful, and accessible.
          </p>
          <p>
            Every piece in our collection is selected with care, keeping in
            mind the details, comfort, and versatility that make a piece
            special.
          </p>
        </div>
      </section>

      <section className={styles.values}>
        <p className={styles.eyebrow}>WHAT WE BELIEVE</p>
        <h2>Our values, in every detail.</h2>

        <div className={styles.valuesGrid}>
          <article>
            <span>01</span>
            <h3>Timeless style</h3>
            <p>Pieces that feel beautiful today and remain relevant tomorrow.</p>
          </article>

          <article>
            <span>02</span>
            <h3>Thoughtful selection</h3>
            <p>We value the details, quality, and character behind every piece.</p>
          </article>

          <article>
            <span>03</span>
            <h3>Everyday confidence</h3>
            <p>Fashion that helps you feel comfortable and confident as yourself.</p>
          </article>
        </div>
      </section>

      <section className={styles.closing}>
        <p className={styles.eyebrow}>FIND YOUR NEXT FAVORITE</p>
        <h2>A little something special, just for you.</h2>
        <Link to="/catalog" className={styles.shopButton}>
          Explore the collection
        </Link>
      </section>
    </main>
  );
}
