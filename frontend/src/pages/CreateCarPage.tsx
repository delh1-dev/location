/*
- type evt: SubmitEvent<HTMLFormElement>
- headers: { "Content-Type": "application/json" },
- body: JSON.stringify(data),
- const data = Object.fromEntries(formData);

ℹ️ Version formData seul: bonne pour l'upload de fichiers (backend->multer)
*/

import type { SubmitEvent } from "react";

export default function CreateCarPage() {
  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);

    fetch("http://localhost:3000/voitures", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  return (
    <>
      <h1>Créer un nouveau CreateCarPage</h1>
      <form onSubmit={hSubmit}>
        <label>
          marque
          <input type="text" name="marque" />
        </label>
        <label>
          modele
          <textarea name="modele"></textarea>
        </label>
        <label>
          prix_par_jour
          <textarea name="prix_par_jour"></textarea>
        </label>
        <label>
          disponible
          <textarea name="disponible"></textarea>
        </label>
        <button type="submit">Enregistrer</button>
      </form>
    </>
  );
}
