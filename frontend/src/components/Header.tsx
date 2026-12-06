import styles from "../styles/Header.module.css";
import { Link } from "react-router";
import { FaUser, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <img src="/Logo.png" alt="Logo CarRent" className={styles.Logo} />
        <button className={styles.burger} onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
        <div className={`${styles.links} ${open ? styles.open : ""}`}>
          <Link to="/" onClick={() => setOpen(false)}>
            Accueil
          </Link>
          <a href="/#voitures">Nos voitures</a>
          <a href="/#contact">Contact</a>
          <Link to="/Connexion" className={styles.button}>
            <FaUser /> Connexion
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
