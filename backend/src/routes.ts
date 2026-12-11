import { Router } from "express";
import { config } from "dotenv";
import { Pool } from "pg";

config();
const db = new Pool({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

export const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "API location OK" });
});

router.get("/voitures", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM voitures");
  res.json(rows);
});

router.get("/voitures/:id", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM voitures WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

router.get("/reservations", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM reservations");
  res.json(rows);
});

router.delete("/reservations/:id", async (req, res) => {
  const { rows } = await db.query("DELETE FROM reservations WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

router.post("/voitures", async (req, res) => {
  const { rows } = await db.query(
    `INSERT INTO voitures (marque, modele, prix_par_jour, disponible) VALUES ($1, $2, $3, $4)`,
    [
      req.body.marque,
      req.body.modele,
      req.body.prix_par_jour,
      req.body.disponible,
    ],
  );

  res.json(rows);
});

router.post("/reservations", async (req, res) => {
  const { rows } = await db.query(
    "INSERT INTO reservations (voiture_id, nom_client, date_debut, date_fin, email) values ($1, $2, $3, $4, $5)",

    [
      req.body.voiture_id,
      req.body.nom_client,
      req.body.date_debut,
      req.body.date_fin,
      req.body.email,
    ],
  );
  res.json(rows);
});

router.get("/reservations/:id", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM reservations WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

router.put("/reservations/:id", async (req, res) => {
  const { id } = req.params;
  const { nom_client, email, date_debut, date_fin } = req.body;
  const { rows } = await db.query(
    `UPDATE reservations SET nom_client=$1, email=$2, date_debut=$3, date_fin=$4 WHERE id=$5`,
    [nom_client, email, date_debut, date_fin, id],
  );
  res.json(rows[0]);
});

export default router;
