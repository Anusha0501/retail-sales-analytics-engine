// backend/src/index.js
import express from "express";
import cors from "cors";
import salesRoutes from "./routes/salesRoute.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Retail Sales Backend running");
});

app.use("/api/sales", salesRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
