import mongoose from "mongoose";
const Schema = mongoose.Schema;

const leaveSchema = new Schema({
  employee: {
    type: Schema.Types.ObjectId,
    ref: "Employee",
  },
  leaveType: String,
  fromDate: String,
  toDate: String,
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending",
  },
  date: {
    type: Date,
    default: Date.now,
  },
  rejectReason: String,
});

const Leave = mongoose.model("leave", leaveSchema);
export default Leave;
