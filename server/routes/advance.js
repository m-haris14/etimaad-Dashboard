import express from "express";
const router = express.Router();
import {
  addAdvance,
  getAdvance,
  singleAdvance,
  deleteAdvance,
} from "../Controller/advance.js";

router.post("/", addAdvance);

// 📋 Get All Advances
router.get("/", getAdvance);

// 🧾 Get Advance by Employee ID
router.get("/employee/:id", singleAdvance);

router.delete("/:id", deleteAdvance);

export default router;
