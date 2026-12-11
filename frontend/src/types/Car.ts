export type Car = {
  id: number;
  marque: string;
  modele: string;
  prix_par_jour: number;
  disponible: boolean;
  image: string;
  puissance: string;
};

export type Reservations = {
  id: number;
  voitures_id: number;
  nom_client: string;
  email: string;
  date_debut: string;
  date_fin: string;
};
