import { useState, useEffect } from "react";
import ReportBox from "../../../Component/Reports/ReportBox";
import {
  IoMdCheckmarkCircleOutline,
  IoIosInformationCircleOutline,
} from "react-icons/io";
import { BsPerson } from "react-icons/bs";
import { CiCalendar } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";
import axios from "axios";

const Reports = () => {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);

  // Fetch today's attendance
  const fetchTodayAttendance = async () => {
    try {
      const res = await axios.get("http://localhost:5000/attendance/today");
      setEmployees(res.data);
      setFilteredEmployees(res.data);
    } catch (err) {
      console.error("Error fetching today attendance:", err);
    }
  };

  useEffect(() => {
    fetchTodayAttendance();
    const interval = setInterval(fetchTodayAttendance, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, []);

  // Filter employees by search input
  useEffect(() => {
    const filtered = employees.filter((emp) => {
      const employee = emp.employee || {};
      const dept = employee.department?.name || "";
      const project =
        employee.project?.length > 0
          ? employee.project.map((p) => p.projectName).join(", ")
          : employee.projectName || "-";
      const name = employee.employeeName || "";
      return (
        name.toLowerCase().includes(search.toLowerCase()) ||
        dept.toLowerCase().includes(search.toLowerCase()) ||
        project.toLowerCase().includes(search.toLowerCase())
      );
    });
    setFilteredEmployees(filtered);
  }, [search, employees]);

  // Toggle Active/Inactive manually
  const toggleStatus = async (emp) => {
    try {
      const newStatus = emp.employeeStatus === "Active" ? "Inactive" : "Active";

      await axios.patch(`http://localhost:5000/attendance/status/${emp._id}`, {
        status: newStatus,
      });

      setEmployees((prev) =>
        prev.map((e) =>
          e._id === emp._id ? { ...e, employeeStatus: newStatus } : e
        )
      );
      setFilteredEmployees((prev) =>
        prev.map((e) =>
          e._id === emp._id ? { ...e, employeeStatus: newStatus } : e
        )
      );
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Error updating status");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "text-green-800 bg-green-200";
      case "Inactive":
        return "text-red-800 bg-red-200";
      default:
        return "text-gray-600";
    }
  };

  // Calculate total and average attendance
  const totalAttendance = filteredEmployees.reduce(
    (sum, emp) => sum + (emp.employee?.attendancePercent || 0),
    0
  );
  const avgAttendance =
    filteredEmployees.length > 0
      ? (totalAttendance / filteredEmployees.length).toFixed(2)
      : 0;

  return (
    <div>
      {/* Header */}
      <div>
        <p className="text-xl font-medium">Employee Reports</p>
        <p className="text-md text-gray-500">
          IT Department - Manage and view detailed reports for your team
          members.
        </p>
      </div>

      {/* Report Boxes */}
      <div className="flex justify-center gap-4 items-center mt-5">
        <ReportBox
          text="Total Employees"
          icons={<BsPerson size={40} strokeWidth={0.5} />}
          textColor="rgb(21, 93, 252)"
          color="rgba(21, 93, 252, 0.05)"
          bdColor="rgba(21, 93, 252, 0.08)"
          number={employees.length}
        />
        <ReportBox
          text="Active Today"
          icons={<IoMdCheckmarkCircleOutline size={40} strokeWidth={0.5} />}
          textColor="rgb(5, 223, 114)"
          color="rgba(5, 223, 114, 0.05)"
          bdColor="rgba(5, 223, 114, 0.08)"
          number={employees.filter((e) => e.employeeStatus === "Active").length}
        />
        <ReportBox
          text="Avg. Attendance"
          icons={<CiCalendar size={40} strokeWidth={0.5} />}
          textColor="rgb(245, 74, 0)"
          color="rgba(245, 74, 0, 0.05)"
          bdColor="rgba(245, 74, 0, 0.08)"
          number={`${avgAttendance}%`}
        />
        <ReportBox
          text="Departments"
          icons={<IoIosInformationCircleOutline size={40} strokeWidth={0.5} />}
          textColor="rgb(152, 16, 250)"
          color="rgba(152, 16, 250, 0.05)"
          bdColor="rgba(152, 16, 250, 0.08)"
          number={
            [...new Set(employees.map((e) => e.employee?.department?.name))]
              .length
          }
        />
      </div>

      {/* Search */}
      <div className="p-4 mt-5 border border-gray-300 rounded-xl">
        <div className="flex w-full gap-4 h-9">
          <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 w-full bg-stone-100">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Name, Department or Project"
              className="flex-1 border-none outline-none text-gray-700 bg-transparent"
            />
          </div>
          <div className="w-30 cursor-pointer rounded-lg bg-green-600 text-white flex items-center justify-center">
            <FaSearch className="text-white mr-2" size={14} /> Search
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="border border-t-4 border-lime-700 rounded-2xl mt-5 p-8">
        <p className="font-semibold mb-3">Present Employees</p>
        <div className="overflow-x-auto mt-5">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-gray-700 text-sm text-left">
                <th className="px-2 py-2">Employee Name</th>
                <th className="px-2 py-2">Department</th>
                <th className="px-2 py-2">Project</th>
                <th className="px-2 py-2">Attendance%</th>
                <th className="px-2 py-2">Status</th>
                <th className="px-2 py-2">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-600">
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-500">
                    No Present/Late employees today.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => {
                  const employee = emp.employee || {};
                  const department = employee.department || {};
                  return (
                    <tr
                      key={emp._id}
                      className={`hover:bg-gray-50 transition-colors duration-200 ${
                        emp.employeeStatus === "Inactive" ? "opacity-50" : ""
                      }`}
                    >
                      <td className="px-3 py-3 border-t border-gray-200">
                        {employee.employeeName || "-"}
                      </td>
                      <td className="px-3 py-3 border-t border-gray-200">
                        {department.name || "-"}
                      </td>
                      <td className="px-3 py-3 border-t border-gray-200">
                        {employee.project?.length > 0
                          ? employee.project
                              .map((p) => p.projectName)
                              .join(", ")
                          : employee.projectName || "-"}
                      </td>
                      <td className="px-3 py-3 border-t border-gray-200">
                        {employee.attendancePercent || "-"}%
                      </td>
                      <td className="px-3 py-3 border-t border-gray-200">
                        <div
                          className={`w-20 font-semibold h-7 rounded-2xl flex justify-center items-center ${getStatusColor(
                            emp.employeeStatus
                          )}`}
                        >
                          {emp.employeeStatus || "-"}
                        </div>
                      </td>
                      <td className="px-3 py-3 border-t border-gray-200">
                        <button
                          onClick={() => toggleStatus(emp)}
                          className="px-2 py-1 rounded bg-blue-600 text-white text-sm"
                        >
                          {emp.employeeStatus === "Active" ? "Hide" : "UnHide"}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
