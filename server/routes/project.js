import express from "express";
const router = express.Router();
import { project } from "../Controller/project.js";

//Add Project
router.post("/", project);

export default router;
