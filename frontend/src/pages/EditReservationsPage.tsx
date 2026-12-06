import { useEffect, useState, type SubmitEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Reservations } from "../types/Car";
import { toast } from "react-toastify";

export default function EditReservationsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reservation, setReservation] = useState<Reservations | null>(null);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:3000/reservations/${id}`);
      const cleanData = (await rawData.json()) as Reservations;
      setReservation(cleanData);
    }
    fetchData();
  }, [id]);

  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    await fetch(`http://localhost:3000/reservations/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    navigate("/");
    toast("Réservation modifiée avec succès !");
  };

  const hDelete = async () => {
    const ok = window.confirm(
      "Voulez-vous vraiment supprimer cette réservation ?",
    );
    if (!ok) return;

    await fetch(`http://localhost:3000/reservations/${id}`, {
      method: "DELETE",
    });

    navigate("/");
    toast("Réservation supprimée avec succès !");
  };

  if (reservation === null) {
    return <p>Chargement de la réservation n°{id}...</p>;
  }

  return (
    <article>
      <h1>
        Édition de la réservation n°{id} : {reservation.nom_client}
      </h1>
      <form onSubmit={hSubmit}>
        <label>
          Nom du client
          <input
            type="text"
            name="nom_client"
            defaultValue={reservation.nom_client}
          />
        </label>
        <label>
          Email
          <input type="email" name="email" defaultValue={reservation.email} />
        </label>
        <label>
          Date de début
          <input
            type="date"
            name="date_debut"
            defaultValue={reservation.date_debut}
          />
        </label>
        <label>
          Date de fin
          <input
            type="date"
            name="date_fin"
            defaultValue={reservation.date_fin}
          />
        </label>
        <button type="submit">Enregistrer</button>
        <button type="button" onClick={hDelete}>
          x♻️
        </button>
        <Link to={`/editreservations/${id}`}>📝</Link>
      </form>
    </article>
  );
}
