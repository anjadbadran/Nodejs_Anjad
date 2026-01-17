import express from "express";
import {
  getAllPersons,
  getPersonById,
  createPerson,
  updatePerson,
  deletePerson,
} from "../controllers/personController.js";

import can from "../middleware/permission.js";

const router = express.Router();

router.get("/", getAllPersons);
router.get("/:id", getPersonById);
router.post("/", can("create"), createPerson);
router.put("/:id", can("update"), updatePerson);
router.delete("/:id", can("delete"), deletePerson);

export default router;
