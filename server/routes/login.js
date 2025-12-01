import express from "express";
import Employee from "../Model/employee.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { employeeId, password } = req.body;

    if (!employeeId || !password) {
      return res
        .status(400)
        .json({ message: "Employee ID and password are required" });
    }

    // Normalize employee ID (case-insensitive)
    const normalizedId = employeeId.toLowerCase();

    // Find employee and populate department name
    const employee = await Employee.findOne({
      employeeId: { $regex: new RegExp(`^${normalizedId}$`, "i") },
    }).populate("department", "name"); // <-- populate department

    if (!employee) {
      return res
        .status(401)
        .json({ message: "Invalid Employee ID or password" });
    }

    const isMatch = await employee.comparePassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Invalid Employee ID or password" });
    }

    // Generate JWT
    const tokenPayload = {
      _id: employee._id,
      employeeName: employee.employeeName,
      employeeId: employee.employeeId,
      designation: employee.designation,
      department: employee.department, // populated object
    };

    const token = jwt.sign(tokenPayload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    const { password: pw, ...employeeData } = employee._doc;

    res.status(200).json({
      message: "Login successful",
      employee: employeeData,
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
