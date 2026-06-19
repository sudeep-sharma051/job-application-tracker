import express from "express";
import cors from "cors";
import applicationRoutes from "./routes/applicationRoutes";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/applications", applicationRoutes);

app.get("/", (req, res) => {
  res.send("API is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
