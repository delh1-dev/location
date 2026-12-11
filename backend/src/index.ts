import express, { json } from "express";
import { config } from "dotenv";
import cors from "cors";
import { router } from "./routes.js";

config();
const PORT = process.env.API_PORT;
const app = express();

app.use(cors());
app.use(json());

app.use("/", router);

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
