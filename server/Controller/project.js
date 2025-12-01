import Project from "../Model/project.js";
import Employee from "../Model/employee.js";

export const project = async (req, res) => {
  try {
    const { projectName, description, startDate, endDate, employees } =
      req.body;

    if (!employees || employees.length === 0)
      return res.status(400).json({ message: "Select at least one employee" });

    // Auto-assign department from first employee
    const firstEmployee = await Employee.findById(employees[0]);
    const department = firstEmployee ? firstEmployee.department : null;

    const project = new Project({
      projectName,
      description,
      startDate,
      endDate,
      employees,
      department,
    });

    await project.save();
    res.status(201).json({ message: "Project created successfully", project });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "Error creating project", error: err.message });
  }
};
