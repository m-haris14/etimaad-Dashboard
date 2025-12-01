import express from "express";
const router = express.Router();
import {
  addAttendance,
  updateAttendance,
  getAttendance,
  updateCheckOut,
  todaySingleEmployeeAttendance,
  todayAttendance,
  statusUpdate,
} from "../Controller/attendance.js";

// POST attendance (handles both check-in and check-out)
router.post("/", addAttendance);

router.patch("/:id", updateAttendance);

// GET all attendance
router.get("/", getAttendance);

// GET today's attendance for a single employee
router.get("/today/:employeeId", todaySingleEmployeeAttendance);

// 2️⃣ Update Checkout
router.patch("/checkout/:id", updateCheckOut);

// GET today's attendance
router.get("/today", todayAttendance);

// 5️⃣ Toggle Active/Inactive manually
router.patch("/status/:id", statusUpdate);

export default router;
