import mongoose from "mongoose";
const Schema = mongoose.Schema;

const loanSchema = new Schema(
  {
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    loanType: {
      type: String,
      required: true,
    },
    totalLoan: {
      type: Number,
      required: true,
    },
    loanStartDate: {
      type: Date,
      required: true,
    },
    numInstallments: {
      type: Number,
      required: true,
    },
    installmentAmount: {
      type: String,
      required: true,
    },
    remarks: {
      type: String,
      default: "",
    },

    // 🔽 NEW FIELDS FOR PROGRESS TRACKING
    installmentsPaid: {
      type: Number,
      default: 0,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Loan = mongoose.model("loan", loanSchema);
export default Loan;
