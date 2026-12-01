import styles from "./Header.module.css";
import { Link } from "react-router";
import { FaUser } from "react-icons/fa";

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <img src="/Logo.png" alt="Logo CarRent" className={styles.Logo} />
        <div className={styles.links}>
          <Link to="/">Accueil</Link>
          <Link to="/Voitures">Nos voitures</Link>
          <Link to="/Contact">Contact</Link>
        </div>
        <Link to="/Connexion" className={styles.button}>
          <FaUser></FaUser>Connexion
        </Link>
      </nav>
    </header>
  );
};
export default Header;
