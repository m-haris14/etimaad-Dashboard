import mongoose from "mongoose";
import bcrypt from "bcrypt";

const Schema = mongoose.Schema;

const employeeSchema = new Schema({
  // Employee Details
  employeeId: { type: String, required: true, unique: true },
  employeeName: String,
  fatherName: String,
  gender: String,
  cnic: String,
  ntn: String,
  passportNumber: String,
  dateOfBirth: String,
  eobiNumber: String,
  nationality: String,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  contact: String,
  address: String,
  city: String,
  bloodGroup: String,
  qualification: String,
  discipline: String,
  institute: String,
  yearOfComplition: String,

  // Company Details
  employeeType: String,
  employeeStatus: String,
  designation: String,
  department: {
    type: Schema.Types.ObjectId,
    ref: "Department",
  },
  division: String,
  unit: String,
  projectName: String,
  location: String,
  reportTo: String,
  dateOfJoining: String,
  confirmationStatus: String,
  dateOfConfirmation: String,
  dateOfLeaving: String,
  employementNo: String,

  // Salary Details
  basicPay: Number,
  houseRent: Number,
  utilities: Number,
  grossSalary: Number,
  tax: Number,
  incomeTax: Number,
  grade: String,
  medicalOPD: Number,
  carAllowance: Number,
  conveyanceAllowance: Number,
  companyCar: String,
  telephoneAllowance: Number,
  salaryCurrancy: String,

  // Miscellaneous
  pfStatus: String,
  interestStatus: String,
  dateOfMembership: String,
  contractPeriod: String,
  contractExpiry: String,

  // Documents
  employeePicture: String,
  cv: String,
  cnicCopy: String,
  eobiCard: String,
  passportScan: String,
  appointmentLetter: String,
  medicalCertificate: String,
});

// ----------------- PASSWORD HASHING -----------------
employeeSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); // Only hash if password changed
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// ----------------- COMPARE PASSWORD METHOD -----------------
// Compare password safely
employeeSchema.methods.comparePassword = async function (candidatePassword) {
  if (!this.password) return false; // <<< SAFETY CHECK
  return await bcrypt.compare(candidatePassword, this.password);
};

// ----------------- CREATE MODEL -----------------
const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
