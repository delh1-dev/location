import styles from "../styles/Footer.module.css";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.socials}>
        <nav className={styles.nav}>
          <img src="/Logo.png" alt="Logo CarRent" className={styles.Logo} />
        </nav>
        <a href="/#contact">Contatti@carrent.it</a>
        <a href="https://facebook.com">
          <FaFacebook />
        </a>
        <a href="https://instagram.com">
          <FaInstagram />
        </a>
        <a href="https://x.com">
          <FaXTwitter />
        </a>
      </div>
      <p className={styles.copyright}>© 2026 CarRent</p>
    </footer>
  );
};

export default Footer;
