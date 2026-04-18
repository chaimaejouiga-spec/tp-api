import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  nomComplet: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  telephone: {
    type: String,
    required: true
  },
  ville: {
    type: String,
    required: true
  }
}, { timestamps: true });

const Client = mongoose.model("Client", clientSchema);

export default Client;