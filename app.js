import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import produitRoutes from "./routes/produitRoutes.js";

import clientRoutes from "./routes/clientRoutes.js";

import commandeRoutes from "./routes/commandeRoutes.js";

const app = express();

// middleware
app.use(cors());
app.use(express.json());


// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/api_commerce")
.then(() => console.log("MongoDB connecté"))
.catch(err => console.log(err));

// routes
app.use("/clients", clientRoutes);
app.use("/produits", produitRoutes);
app.use("/commandes", commandeRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API is working 🚀");
});

// server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
