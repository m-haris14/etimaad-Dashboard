import mongoose from "mongoose";
const Schema = mongoose.Schema;

const advanceSchema = new Schema(
  {
    employeeId: {
      type: Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },
    advanceAmount: {
      type: Number,
      required: true,
    },
    advanceDate: {
      type: Date,
      required: true,
    },
    monthlyDeduction: {
      type: Number,
      required: true,
    },
    adjustmentType: {
      type: String,
      required: true,
    },
    remarks: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Advance = mongoose.model("advance", advanceSchema);
export default Advance;
