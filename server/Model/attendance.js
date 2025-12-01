import mongoose from "mongoose";
const Schema = mongoose.Schema;

const AttendanceSchema = new Schema({
  employee: {
    type: Schema.Types.ObjectId,
    ref: "Employee",
    required: true,
  },
  department: {
    type: Schema.Types.ObjectId,
    ref: "Department",
  },
  checkIn: Date,
  checkOut: Date,
  hours: String,
  status: String,
  reason: String,
  date: {
    type: Date,
    default: Date.now,
  },
  employeeStatus: {
    type: String,
    enum: ["Active", "Inactive"],
    default: "Active",
  },
});

const Attendance = mongoose.model("Attendance", AttendanceSchema);
export default Attendance;
