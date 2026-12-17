
import styles from './Features.module.css';

export default function Features() {
  return (
    <section className={styles.features} id="services">
      <div className={styles.heading}>
        <h2>Our Services</h2>
        <p>We create beautiful spaces for your everyday life.</p>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.image1}></div>
          <h3>Interior Design</h3>
          <p>Beautiful and comfortable interiors made for you.</p>
        </div>

        <div className={styles.card}>
          <div className={styles.image2}></div>
          <h3>Space Planning</h3>
          <p>Smart solutions for every corner of your home.</p>
        </div>

        <div className={styles.card}>
          <div className={styles.image3}></div>
          <h3>Home Styling</h3>
          <p>Details that make your home feel special.</p>
        </div>
      </div>
    </section>
  );
}
