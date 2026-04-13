import cors from "cors";
import express from "express";
import "dotenv/config";
import { startDB } from "./src/config/db.js";
import { taskRouter } from "./src/routes/task.routes.js";

const app = express();
const PORT = parseInt(process.env.PORT, 10) || 3001;

app.use(cors());
app.use(express.json());

app.use("/api", taskRouter);

app.listen(PORT, async () => {
  await startDB();
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});