
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>
          Creating spaces
          <br />
          that feel alive !
        </h1>

        <p>
          Thoughtfully planned interiors that adapt to
          your lifestyle, budget, and the way your
          home evolves over time.
        </p>

        <button className={styles.button}>
          Book a consultation
        </button>
      </div>

      <div className={styles.images}>
        <div className={styles.mainImage}></div>
        <div className={styles.smallImage}></div>
      </div>
    </section>
  );
}
