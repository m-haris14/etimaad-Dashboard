import express from "express";
const router = express.Router();
import {
  addDepartment,
  getDepartment,
  singleDepartment,
  updateDepartment,
  deleteDepartment,
} from "../Controller/department.js";

router.post("/", addDepartment);

// Get all departments
router.get("/", getDepartment);

// Get a single department by ID
router.get("/:id", singleDepartment);

// Update a department
router.put("/:id", updateDepartment);

// Delete a department
router.delete("/:id", deleteDepartment);

export default router;
