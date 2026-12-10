import styles from "../styles/CarCard.module.css";
import { type Car } from "../types/Car";
import { useNavigate } from "react-router";

type CarCardProps = {
  car: Car;
};
function CarCard({ car }: CarCardProps) {
  const navigate = useNavigate();
  return (
    <div className={styles.card}>
      <img src={car.image} alt={`${car.marque} ${car.modele}`} />
      <h3>
        {car.marque} {car.modele}
      </h3>
      <p>à partir de {car.prix_par_jour} €/jour</p>
      <button onClick={() => navigate(`/reservation/${car.id}`)}>
        Louer maintenant
      </button>
    </div>
  );
}

export default CarCard;
