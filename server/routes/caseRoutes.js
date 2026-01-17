import express from "express";
import {
  getAllCases,
  getCaseById,
  createCase,
  updateCase,
  deleteCase,
} from "../controllers/caseController.js";

const router = express.Router();

router.get("/", getAllCases);
router.get("/:id", getCaseById);
router.post("/", createCase);
router.put("/:id", updateCase);
router.delete("/:id", deleteCase);

export default router;