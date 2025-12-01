import Salary from "../Model/salary.js";

export const addSalary = async (req, res) => {
  try {
    const { employeeId, netPay, deduction, deductionReason, status } = req.body;

    const salary = new Salary({
      employeeId,
      netPay,
      deduction,
      status,
      deductionReason,
    });

    await salary.save();
    res.status(201).json({ message: "Salary saved successfully", salary });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getSalary = async (req, res) => {
  try {
    const salaries = await Salary.find().populate({
      path: "employeeId",
      populate: { path: "department" },
    });

    res.status(200).json(salaries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
