import { useContext } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthContext } from "./View/Layout/AuthContext";

// Admin Pages
import Dashboard from "./View/Pages/Dashboard/dashboard";
import BioData from "./View/Pages/BioData/BioData";
import Register from "./View/Pages/Register/Register";
import Reports from "./View/Pages/Reports/Reports";
import PayRoll from "./View/Pages/PayRoll/PayRoll";
import Attandence from "./View/Pages/Attandence/Attandence";
import Leaves from "./View/Pages/Leaves/Leaves";
import Announcements from "./View/Pages/Announcements/Announcements";
import Settings from "./View/Pages/Settings/Settings";

// Employee Pages
import EmployeeDashboard from "./View/Pages/Employee/EmployeeDashboard";
import EmployeeAttandence from "./View/Pages/Attandence/EmployeeAttandence";
import EmployeeLeaves from "./View/Pages/Leaves/EmployeeLeaves";
import EmployeePayRoll from "./View/Pages/PayRoll/EmployeePayRoll";
import Notices from "./View/Pages/Notices/Notices";
import Application from "./View/Pages/Application/Application";

// Auth Pages
import UserLogin from "./View/Pages/User/userLogin";

// Layouts
import Layout from "./View/Layout/Layout";
import EmployeeLayout from "./View/Layout/EmployeeLayout";
import PayrollLayout from "./View/Layout/PayrollLayout";

//Payroll Pages
import SalaryCalculation from "./View/Pages/SalaryCalculation/SalaryCalculation";
import SalaryDeduction from "./View/Pages/SalaryDeduction/SalaryDeduction";
import PayRollDashboard from "./View/Pages/PayRoll/PayRollDashboard";
import AdvanceAdjustments from "./View/Pages/AdvanceAdjustments/AdvanceAdjustments";
import Profile from "./View/Pages/Profile/Profile";

function App() {
  const { token, user } = useContext(AuthContext);
  const designation = user?.designation;

  const isAdmin = designation === "Admin";
  const isPayroll =
    designation === "Payroll Manager" || designation === "Payroll";
  const isEmployee = !isAdmin && !isPayroll;

  return (
    <Router>
      <Routes>
        {/* Public Route */}
        {!token && (
          <>
            <Route path="/login" element={<UserLogin />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}

        {/* ================= ADMIN ROUTES ================= */}
        {token && isAdmin && (
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="biodata" element={<BioData />} />
            <Route path="register" element={<Register />} />
            <Route path="attandence" element={<Attandence />} />
            <Route path="leaves" element={<Leaves />} />
            <Route path="payroll" element={<PayRoll />} />
            <Route path="reports" element={<Reports />} />
            <Route path="announcements" element={<Announcements />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        )}

        {/* ================= PAYROLL ROUTES ================= */}
        {token && isPayroll && (
          <Route path="/" element={<PayrollLayout />}>
            <Route index element={<PayRollDashboard />} />
            <Route path="payroll" element={<PayRoll />} />
            <Route path="salaryCalculation" element={<SalaryCalculation />} />
            <Route path="salaryDeduction" element={<SalaryDeduction />} />
            <Route path="advanceAdjustments" element={<AdvanceAdjustments />} />
            <Route path="notices" element={<Notices />} />
            <Route path="profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        )}

        {/* ================= EMPLOYEE ROUTESS ================= */}
        {token && isEmployee && (
          <Route path="/" element={<EmployeeLayout />}>
            <Route index element={<EmployeeDashboard />} />
            <Route path="attandence" element={<EmployeeAttandence />} />
            <Route path="leaves" element={<EmployeeLeaves />} />
            <Route path="payroll" element={<EmployeePayRoll />} />
            <Route path="notices" element={<Notices />} />
            <Route path="applications" element={<Application />} />
            <Route path="profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        )}
      </Routes>
    </Router>
  );
}

export default App;
