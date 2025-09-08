import produitRoutes from "./src/routes/produit.routes.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config({ path: "./.env" });
 
const app = express();
app.use(cors());
app.use(express.json());

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connecté"))
.catch(err => console.error("❌ Erreur MongoDB:", err));

// Route test
app.get("/api/test", (req, res) => {
  res.json({ message: "API fonctionne ✅" });
});

// Routes Produits
app.use("/api/produits", produitRoutes);

// Démarrage serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Serveur lancé sur le port ${PORT}`);
});