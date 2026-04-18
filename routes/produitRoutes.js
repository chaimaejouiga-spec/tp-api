import express from "express";
import {
  addProduit,
  getProduits,
  getProduitById,
  updateProduit,
  deleteProduit
} from "../controllers/produitController.js";

const router = express.Router();

router.post("/", addProduit);
router.get("/", getProduits);
router.get("/:id", getProduitById);
router.put("/:id", updateProduit);
router.delete("/:id", deleteProduit);

export default router;