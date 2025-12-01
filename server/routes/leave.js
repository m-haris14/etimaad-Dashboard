import express from "express";
const router = express.Router();
import { getLeave, addLeave, leaveStatusUpdate } from "../Controller/leave.js";

//Leave Route

router.get("/", getLeave);

// ✅ Add new leave
router.post("/", addLeave);

// ✅ Update leave status (approve / reject)
router.put("/:id", leaveStatusUpdate);

export default router;
