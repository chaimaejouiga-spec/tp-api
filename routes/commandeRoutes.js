import express from "express";
import {
  addCommande,
  getCommandes,
  getCommandeById,
  updateCommande,
  deleteCommande
} from "../controllers/commandeController.js";

const router = express.Router();

router.post("/", addCommande);
router.get("/", getCommandes);
router.get("/:id", getCommandeById);
router.put("/:id", updateCommande);
router.delete("/:id", deleteCommande);

export default router;