// Project model
import mongoose from "mongoose";
const Schema = mongoose.Schema;

const projectSchema = new Schema({
  projectName: { type: String, required: true },
  description: String,
  startDate: String,
  endDate: String,
  department: { type: Schema.Types.ObjectId, ref: "Department" }, // auto from employee
  employees: [{ type: Schema.Types.ObjectId, ref: "Employee" }],
});

const Project = mongoose.model("Project", projectSchema);
export default Project;
