import express from "express";
import {
  getAllPersonCases,
  createPersonCase,
  deletePersonCase,
} from "../controllers/personCaseController.js";

const router = express.Router();

router.get("/", getAllPersonCases);
router.post("/", createPersonCase);
router.delete("/:id", deletePersonCase);

export default router;
