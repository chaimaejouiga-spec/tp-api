import mongoose from "mongoose";

const commandeSchema = new mongoose.Schema({
  dateCommande: {
    type: Date,
    default: Date.now
  },
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client",
    required: true
  },
  produits: [
    {
      produit: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Produit",
        required: true
      },
      quantite: {
        type: Number,
        required: true
      }
    }
  ],
  montantTotal: {
    type: Number,
    required: true
  }
}, { timestamps: true });

const Commande = mongoose.model("Commande", commandeSchema);

export default Commande;