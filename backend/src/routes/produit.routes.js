// backend/src/routes/produit.routes.js
import express from "express";
import mongoose from "mongoose";
import Produit from "../models/produit.js";

const router = express.Router();

/** Lister tous les produits */
router.get("/", async (req, res) => {
  try {
    const produits = await Produit.find().sort({ createdAt: -1 });
    res.json(produits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/** Récupérer un produit par ID */
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "ID invalide" });
  }
  try {
    const produit = await Produit.findById(id);
    if (!produit) return res.status(404).json({ message: "Produit non trouvé" });
    res.json(produit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/** Ajouter un produit */
router.post("/", async (req, res) => {
  try {
    const produit = new Produit(req.body);
    const saved = await produit.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/** Mettre à jour un produit */
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "ID invalide" });
  }
  try {
    const updated = await Produit.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Produit non trouvé" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/** Supprimer un produit */
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "ID invalide" });
  }
  try {
    const deleted = await Produit.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Produit non trouvé" });
    res.json({ message: "Produit supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;