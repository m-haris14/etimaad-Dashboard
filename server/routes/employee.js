import express from "express";
const router = express.Router();

import {
  getEmployee,
  getSingleEmployee,
  updateEmployee,
  addEmployee,
  updateEmployeePassword,
} from "../Controller/employee.js";
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

//Employee

router.get("/", getEmployee);

router.get("/:id", getSingleEmployee);

router.put("/:id/password", updateEmployeePassword);

// ✅ Update employee data
router.put(
  "/:id",
  upload.fields([
    { name: "employeePicture", maxCount: 1 },
    { name: "cv", maxCount: 1 },
    { name: "cnicCopy", maxCount: 1 },
    { name: "eobiCard", maxCount: 1 },
    { name: "passportScan", maxCount: 1 },
    { name: "appointmentLetter", maxCount: 1 },
    { name: "medicalCertificate", maxCount: 1 },
  ]),
  updateEmployee
);

// Add Employee
router.post(
  "/",
  upload.fields([
    { name: "employeePicture", maxCount: 1 },
    { name: "cv", maxCount: 1 },
    { name: "cnicCopy", maxCount: 1 },
    { name: "eobiCard", maxCount: 1 },
    { name: "passportScan", maxCount: 1 },
    { name: "appointmentLetter", maxCount: 1 },
    { name: "medicalCertificate", maxCount: 1 },
  ]),
  addEmployee
);

export default router;
