
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>NOMA</div>

      <nav className={styles.nav}>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#pricing">Pricing</a>
      </nav>

      <div className={styles.buttons}>
        <button className={styles.login}>LOG IN</button>
        <button className={styles.consultation}>
          Get free Consultation
        </button>
      </div>
    </header>
  );
}
