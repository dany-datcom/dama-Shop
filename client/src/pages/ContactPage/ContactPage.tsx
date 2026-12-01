import styles from "./ContactPage.module.css";

export default function ContactPage() {
  return (
    <main className={styles.contact}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>WE ARE HERE FOR YOU</p>
        <h1>Let’s start a conversation.</h1>
        <p>
          Have a question about an order, a product, or simply want to say hello?
          We would love to hear from you.
        </p>
      </section>

      <section className={styles.content}>
        <div className={styles.contactInfo}>
          <p className={styles.eyebrow}>GET IN TOUCH</p>
          <h2>We’d love to hear from you.</h2>
          <p>
            Whether you need assistance or have something to share,
            our team is happy to help.
          </p>

          <div className={styles.infoItem}>
            <span>Email</span>
            <p>hello@damashop.com</p>
          </div>

          <div className={styles.infoItem}>
            <span>Customer care</span>
            <p>Monday – Friday</p>
          </div>

          <div className={styles.infoItem}>
            <span>Social media</span>
            <p>Follow us for new arrivals and inspiration.</p>
          </div>
        </div>

        <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
          <div className={styles.formRow}>
            <label>
              Your name
              <input type="text" name="name" placeholder="Your name" required />
            </label>

            <label>
              Your email
              <input type="email" name="email" placeholder="you@example.com" required />
            </label>
          </div>

          <label>
            Subject
            <input type="text" name="subject" placeholder="How can we help?" required />
          </label>

          <label>
            Message
            <textarea name="message" rows={6} placeholder="Write your message here..." required />
          </label>

          <button type="submit">Send message</button>
          <p className={styles.formNote}>
            This form is a preview. Message delivery will be configured later.
          </p>
        </form>
      </section>
    </main>
  );
}
