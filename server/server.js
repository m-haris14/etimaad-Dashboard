import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Routes
import loginRouter from "./routes/login.js";
import employeeRouter from "./routes/employee.js";
import attendanceRouter from "./routes/attendance.js";
import announcement from "./routes/announcement.js";
import leaveRouter from "./routes/leave.js";
import salaryRouter from "./routes/salary.js";
import advanceRouter from "./routes/advance.js";
import loanRouter from "./routes/loan.js";
import departmentRouter from "./routes/department.js";
import projectRouter from "./routes/project.js";

// Employee model
import Employee from "./Model/employee.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/login", loginRouter);
app.use("/employee", employeeRouter);
app.use("/attendance", attendanceRouter);
app.use("/announcement", announcement);
app.use("/leave", leaveRouter);
app.use("/salary", salaryRouter);
app.use("/advance", advanceRouter);
app.use("/loan", loanRouter);
app.use("/department", departmentRouter);
app.use("/project", projectRouter);

// ------------------- MONGODB CONNECTION -------------------
mongoose
  .connect("mongodb://localhost:27017/dashboardDB")
  .then(async () => {
    console.log("✅ MongoDB Connected");

    // -------- CREATE DEFAULT ADMIN EMPLOYEE --------
    const defaultAdmin = await Employee.findOne({ employeeId: "EMP000" });
    if (!defaultAdmin) {
      const adminEmployee = new Employee({
        employeeId: "EMP000",
        employeeName: "Uzair",
        email: "uzair@gmail.com",
        password: "uzair",
        designation: "Admin",
      });
      await adminEmployee.save();
    } else {
      console.log("✅ Admin already exists");
    }
  })
  .catch((err) => console.log(err));

// ------------------- START SERVER -------------------
app.listen(5000, () =>
  console.log("✅ Server running on http://localhost:5000")
);
