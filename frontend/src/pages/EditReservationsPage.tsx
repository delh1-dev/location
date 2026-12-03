import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate, useParams } from "react-router";
import type { Reservations } from "../types/Car";
import { toast } from "react-toastify";

export default function EditReservationsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [Reservations, setReservations] = useState<Reservations | null>(null);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:3000/reservations/${id}`);
      const cleanData = (await rawData.json()) as Reservations;
      setReservations(cleanData);
    }
    fetchData();
  }, []);

  const hSubmit = async (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    await fetch(`http://localhost:3000/reservations/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    navigate(`/${id}`);
    toast("Article modifié avec succès !");
  };

  if (Reservations === null) {
    return <p>Waiting for Log n°{id}...</p>;
  }

  return (
    <article>
      <h1>
        Edition du Reservations n°{id}: {Reservations.nom_client}
      </h1>
      <form onSubmit={hSubmit}>
        <label>
          Titre
          <input
            type="text"
            name="title"
            defaultValue={Reservations.nom_client}
          />
        </label>
        <label>
          Contenu
          <textarea
            name="content"
            defaultValue={Reservations.nom_client}
          ></textarea>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </article>
  );
}
