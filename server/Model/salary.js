import mongoose from "mongoose";
const Schema = mongoose.Schema;

const SalarySchema = new Schema({
  employeeId: {
    type: Schema.Types.ObjectId,
    ref: "Employee",
  },
  netPay: Number,
  deduction: Number,
  status: String,
  deductionReason: String,
  date: {
    type: Date,
    default: Date.now,
  },
});

const Salary = mongoose.model("salary", SalarySchema);
export default Salary;
