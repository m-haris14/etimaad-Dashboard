import express from "express";
const router = express.Router();
import { addSalary, getSalary } from "../Controller/salary.js";

router.post("/", addSalary);

router.get("/", getSalary);

export default router;
