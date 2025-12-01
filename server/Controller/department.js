import Department from "../Model/department.js";
import Employee from "../Model/employee.js";

export const addDepartment = async (req, res) => {
  try {
    const { name, description, manager } = req.body;
    const department = new Department({ name, description, manager });
    await department.save();
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getDepartment = async (req, res) => {
  try {
    const departments = await Department.find().populate("manager", "name");
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const singleDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id).populate(
      "manager",
      "name"
    );
    if (!department)
      return res.status(404).json({ message: "Department not found" });

    // Optional: fetch all employees in this department
    const employees = await Employee.find({
      department: department._id,
    }).select("name email");

    res.json({ department, employees });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDepartment = async (req, res) => {
  try {
    const { name, description, manager } = req.body;
    const department = await Department.findByIdAndUpdate(
      req.params.id,
      { name, description, manager },
      { new: true, runValidators: true }
    );
    if (!department)
      return res.status(404).json({ message: "Department not found" });
    res.json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department)
      return res.status(404).json({ message: "Department not found" });

    // Optional: Remove department reference from employees
    await Employee.updateMany(
      { department: department._id },
      { $unset: { department: "" } }
    );

    res.json({ message: "Department deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
