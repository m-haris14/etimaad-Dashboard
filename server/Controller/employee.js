import Employee from "../Model/employee.js";
import bcrypt from "bcrypt";

export const getEmployee = async (req, res) => {
  try {
    const employees = await Employee.find().populate("department", "name");
    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ message: "Error fetching employees", error: err });
  }
};

export const getSingleEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate(
      "department"
    );
    if (!employee)
      return res.status(404).json({ message: "Employee not found" });
    res.status(200).json(employee);
  } catch (err) {
    res.status(500).json({ message: "Error fetching employee", error: err });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    // Collect uploaded files (if any)
    const uploadedFiles = req.files
      ? Object.fromEntries(
          Object.entries(req.files).map(([key, val]) => [key, val[0].filename])
        )
      : {};

    // Fetch the employee first
    const employee = await Employee.findById(id);
    if (!employee)
      return res.status(404).json({ message: "Employee not found" });

    // Update password if present (it will be hashed by pre-save)
    if (req.body.password) {
      employee.password = req.body.password;
    }

    Object.keys(req.body).forEach((key) => {
      if (key !== "password") employee[key] = req.body[key];
    });

    // Update uploaded files
    Object.keys(uploadedFiles).forEach((key) => {
      employee[key] = uploadedFiles[key];
    });

    // Save employee (triggers pre-save hook)
    const updatedEmployee = await employee.save();

    const { password, ...employeeData } = updatedEmployee._doc; // remove password

    res.status(200).json({
      message: "Employee updated successfully!",
      employee: employeeData,
    });
  } catch (error) {
    console.error("❌ Error updating employee:", error);
    res.status(500).json({
      message: "Error updating employee",
      error: error.message,
    });
  }
};

export const updateEmployeePassword = async (req, res) => {
  const { id } = req.params;
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword)
    return res.status(400).json({ message: "All fields are required" });

  const employee = await Employee.findById(id);
  if (!employee) return res.status(404).json({ message: "Employee not found" });

  const isMatch = await employee.comparePassword(currentPassword);
  if (!isMatch)
    return res.status(401).json({ message: "Current password incorrect" });

  employee.password = newPassword; // pre-save hook hashes it
  await employee.save();

  res.status(200).json({ message: "Password updated successfully" });
};

export const addEmployee = async (req, res) => {
  try {
    const uploadedFiles = req.files
      ? Object.fromEntries(
          Object.entries(req.files).map(([key, val]) => [key, val[0].filename])
        )
      : {};

    const newEmployee = new Employee({
      ...req.body,
      ...uploadedFiles,
    });

    await newEmployee.save();
    res.status(201).json({ message: "Employee with files saved!" });
  } catch (error) {
    console.error("❌ Error in /employee route:", error);
    res.status(500).json({
      message: "Error saving employee with files",
      error: error.message,
      stack: error.stack,
    });
  }
};
