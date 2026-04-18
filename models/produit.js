import mongoose from "mongoose";

const produitSchema = new mongoose.Schema({
  nomProduit: {
    type: String,
    required: true
  },
  categorie: {
    type: String,
    required: true
  },
  prix: {
    type: Number,
    required: true
  },
  quantiteStock: {
    type: Number,
    required: true
  }
}, { timestamps: true });

const Produit = mongoose.model("Produit", produitSchema);

export default Produit;