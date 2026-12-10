import express, { json } from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";

config();
const PORT = process.env.API_PORT;
const app = express();

app.use(cors());
app.use(json());

const db = new Pool({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

app.get("/", (req, res) => {
  res.json({ message: "API location OK" });
});

app.get("/voitures", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM voitures");
  res.json(rows);
});

app.get("/voitures/:id", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM voitures WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

app.get("/reservations", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM reservations");
  res.json(rows);
});

app.delete("/reservations/:id", async (req, res) => {
  const { rows } = await db.query("DELETE FROM reservations WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

app.post("/voitures", async (req, res) => {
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

app.post("/reservations", async (req, res) => {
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

app.get("/reservations/:id", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM reservations WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

app.put("/reservations/:id", async (req, res) => {
  const { id } = req.params;
  const { nom_client, email, date_debut, date_fin } = req.body;
  const { rows } = await db.query(
    `UPDATE reservations SET nom_client=$1, email=$2, date_debut=$3, date_fin=$4 WHERE id=$5`,
    [nom_client, email, date_debut, date_fin, id],
  );
  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
