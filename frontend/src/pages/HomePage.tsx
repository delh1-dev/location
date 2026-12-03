import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Car } from "../types/Car";
import Banner from "../components/Banner";
import CarCard from "../components/CarCard";
import styles from "../styles/HomePage.module.css";

export default function HomePage() {
  const [voitures, setVoitures] = useState<Car[]>([]);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch("http://localhost:3000/voitures");
      const cleanData = await rawData.json();
      setVoitures(cleanData);
    }
    fetchData();
  }, []);

  return (
    <>
      <Banner />
      <h2 className={styles.title}>Nos Voitures</h2>
      <div id="voitures" className={styles.liste}>
        {voitures.map((voiture) => (
          <CarCard key={voiture.id} car={voiture} />
        ))}
      </div>
      <section id="contact" className={styles.contact}>
        <div className={styles.avantages}>
          <div className={styles.avantage}>
            <h3>Paiement sécurisé</h3>
          </div>
          <div className={styles.avantage}>
            <h3>Assistance 24h/24 et 7j/7</h3>
          </div>
          <div className={styles.avantage}>
            <h3>Kilométrage illimité</h3>
          </div>
        </div>
        <h2>Contact</h2>
        <p>Email : contact@carrent.com</p>
        <p>Téléphone : 39 06 1234 5678</p>
        <p>Adresse : Via del Corso 120, 00186 Roma, Italia.</p>
      </section>
    </>
  );
}
