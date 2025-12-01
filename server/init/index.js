import mongoose from "mongoose";
import Employee from "../Model/employee.js";
import EmployeeData from "./data.js"; // make sure this file exports an array of employee objects

const MONGO_URL = "mongodb://localhost:27017/dashboardDB";

// Connect to MongoDB
async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("✅ MongoDB Connected Successfully");
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err);
  }
}

main();

// Initialize Database (seed)
const initDB = async () => {
  try {
    await Employee.deleteMany({});
    await Employee.insertMany(EmployeeData);
    console.log("✅ Employee Data Seeded Successfully");
  } catch (err) {
    console.error("❌ Error Seeding Data:", err);
  } finally {
    mongoose.connection.close();
  }
};

initDB();
