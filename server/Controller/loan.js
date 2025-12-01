import Loan from "../Model/loan.js";

export const getLoan = async (req, res) => {
  try {
    const loans = await Loan.find().populate("employeeId");
    res.json(loans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addLoan = async (req, res) => {
  try {
    const {
      employeeId,
      loanType,
      totalLoan,
      loanStartDate,
      numInstallments,
      remarks,
    } = req.body;

    const installmentAmount = totalLoan / numInstallments;

    const loan = new Loan({
      employeeId,
      loanType,
      totalLoan,
      loanStartDate,
      numInstallments,
      installmentAmount,
      remarks,
      installmentsPaid: 0,
      isPaid: false,
    });

    await loan.save();
    res.status(201).json(loan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const activeLoan = async (req, res) => {
  try {
    const loan = await Loan.findOne({
      employeeId: req.params.id,
      isPaid: false, // only active loan
    }).populate("employeeId");

    res.json(loan || null);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching employee loan", error: err });
  }
};

export const addInstallment = async (req, res) => {
  try {
    const loan = await Loan.findOne({
      employeeId: req.params.id,
      isPaid: false,
    });
    if (!loan) return res.status(404).json({ message: "Loan not found" });

    loan.installmentsPaid += 1;
    if (loan.installmentsPaid >= loan.numInstallments) loan.isPaid = true;

    await loan.save();
    res.json(loan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const fullyPaid = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id);
    if (!loan) return res.status(404).json({ message: "Loan not found" });

    loan.installmentsPaid = loan.numInstallments;
    loan.isPaid = true;
    await loan.save();

    res.json(loan);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteLoan = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id);
    if (!loan) return res.status(404).json({ message: "Loan not found" });

    await Loan.findByIdAndDelete(req.params.id);
    res.json({ message: "Loan deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
