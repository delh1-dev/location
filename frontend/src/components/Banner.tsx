import styles from "./banner.module.css";
import { FiSearch } from "react-icons/fi";
import { FaCar } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { useState } from "react";

const Banner = () => {
  const [date_bebut, setDate_Debut] = useState("");
  const [date_fin, setDate_fin] = useState("");
  const [categorie, setCategorie] = useState("");
  return (
    <section className={styles.Banner}>
      <img src="/Banner.png" alt="Banner" className={styles.img} />
      <div className={styles.hero}>
        <h1>Louer ta voiture en toute simplicité</h1>
        <p>Découvre l'Italie au volant d'une légende</p>
        <div className={styles.flag}>
          <div className={styles.green}></div>
          <div className={styles.white}></div>
          <div className={styles.red}></div>
        </div>
      </div>
      <div className={styles.search}>
        <div className={styles.field}>
          <label>
            <FaCalendarAlt></FaCalendarAlt>
          </label>
          <input type="date" />
        </div>
        <div className={styles.field}>
          <label>
            <FaCalendarAlt></FaCalendarAlt>
          </label>
          <input type="date" />
        </div>
        <div className={styles.field}>
          <label>
            <FaCar></FaCar>
          </label>
          <select>
            <option>Toutes catégories</option>
            <option>Ferrari 296 GTB</option>
            <option>Lamborghini Urus</option>
            <option>Maserati Ghibli</option>
            <option>Alfa Romeo Giulia</option>
            <option>Fiat 500</option>
            <option>Lancia Y</option>
          </select>
        </div>
        <button className={styles.button}>
          <FiSearch></FiSearch>Rechercher
        </button>
      </div>
    </section>
  );
};
export default Banner;
