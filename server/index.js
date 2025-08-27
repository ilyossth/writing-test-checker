import dotenv from 'dotenv';
import express from "express";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000; 

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server ishlayapti 🚀");
});

app.get("/api/hello", (req, res) => {
  res.json({ message: "Salom client! 👋" });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
