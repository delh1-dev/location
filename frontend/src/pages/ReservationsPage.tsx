import styles from "../styles/ReservationsPage.module.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { SubmitEvent } from "react";
import type { Car } from "../types/Car";

export default function ReservationsPage() {
  const { id } = useParams();
  const [voiture, setVoiture] = useState<Car | null>(null);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:3000/voitures/${id}`);
      const cleanData = (await rawData.json()) as Car;
      setVoiture(cleanData);
    }
    fetchData();
  }, [id]);

  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:3000/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };
  if (!voiture) {
    return <p>chargement...</p>;
  }
  return (
    <>
      <div className={styles.card}>
        <img
          className={styles.img}
          src={voiture.image}
          alt={`${voiture.marque} ${voiture.modele}`}
        />
        <h2>
          {voiture.marque} {voiture.modele}
        </h2>
        <p className={styles.puissance}>{voiture.puissance} CH</p>
      </div>

      <h1 className={styles.titre}>Réserver cette voiture</h1>
      <form className={styles.form} onSubmit={hSubmit}>
        <input type="hidden" name="voiture_id" value={voiture.id} />
        <label>
          nom
          <input type="text" name="nom_client" />
        </label>
        <label>
          email
          <input type="email" name="email" />
        </label>
        <label>
          date_debut
          <input type="date" name="date_debut" />
        </label>
        <label>
          date_fin
          <input type="date" name="date_fin" />
        </label>
        <button type="submit">Confirmation de réservation</button>
      </form>
    </>
  );
}
