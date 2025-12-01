import express from "express";
const router = express.Router();
import {
  getLoan,
  addLoan,
  activeLoan,
  addInstallment,
  fullyPaid,
  deleteLoan,
} from "../Controller/loan.js";

// GET all loans
router.get("/", getLoan);

// POST create a loan
router.post("/", addLoan);

// GET active loan by employee
router.get("/employee/:id", activeLoan);

// PATCH add an installment (works with frontend PATCH)
router.patch("/:id/addInstallment", addInstallment);

// PUT mark loan as fully paid
router.put("/:id/markPaid", fullyPaid);

// DELETE loan
router.delete("/:id", deleteLoan);

export default router;
