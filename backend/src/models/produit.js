import mongoose from "mongoose";

const produitSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  description: { type: String },
  prix: { type: Number, required: true },
  categorie: { type: String, required: true },
  stock: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model("Produit", produitSchema);