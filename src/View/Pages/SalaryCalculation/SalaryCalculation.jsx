import { useState, useEffect } from "react";
import { CiCalendar } from "react-icons/ci";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import { LuCalculator } from "react-icons/lu";
import TotalPayrollBox from "../../../Component/Payroll/totalPayrollBox";
import WorkingDaysCalculator from "../../../Component/SalaryCalculation/WorkingDaysCalculator";

const SalaryCalculation = () => {
  const [month, setMonth] = useState("All");
  const [year, setYear] = useState("All");
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [workingDays, setWorkingDays] = useState(0);

  const handleDaysChange = (days) => {
    setWorkingDays(days);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [attendanceRes, employeeRes] = await Promise.all([
          axios.get("http://localhost:5000/attendance"),
          axios.get("http://localhost:5000/employee"),
        ]);
        setEmployees(employeeRes.data);
        setFilteredEmployees(employeeRes.data);
        setAttendance(attendanceRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const filterEmployee = employees.filter((emp) => {
      const name = emp.employeeName?.toLowerCase() || "";
      const id = emp.employeeId?.toLowerCase() || "";
      const designation = emp.designation?.toLowerCase() || "";

      return (
        name.includes(search.toLowerCase()) ||
        id.includes(search.toLowerCase()) ||
        designation.includes(search.toLowerCase())
      );
    });

    setFilteredEmployees(filterEmployee);
  }, [search, employees]);

  const HandleFilter = (e) => {
    e.preventDefault();
    let filterEmployee = employees.filter((emp) => {
      const matchesSearch =
        emp.employeeName.toLowerCase().includes(search.toLowerCase()) ||
        emp.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        emp.designation.toLowerCase().includes(search.toLowerCase());
      return matchesSearch;
    });
    setFilteredEmployees(filterEmployee);
  };

  return (
    <div>
      <div>
        <p className="text-xl font-medium">Salary Calculation</p>
        <p className="text-md text-gray-500">
          Calculate employee salaries based on attendance and working days
        </p>
      </div>
      <WorkingDaysCalculator onDaysChange={handleDaysChange} />

      <div className="p-4 mt-5 border border-gray-300 rounded-xl">
        <form className="flex w-full gap-4 h-9" onSubmit={HandleFilter}>
          <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 w-full bg-stone-100">
            <input
              type="text"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Name, Employee ID or Designation"
              className="flex-1 border-none outline-none text-gray-700 placeholder-gray-400 bg-transparent"
            />
          </div>
          <div className="w-30 cursor-pointer h-auto rounded-lg bg-green-600 text-white">
            <button className="flex justify-center items-center w-full h-full">
              <FaSearch className="text-white mr-2" size={14} /> Search
            </button>
          </div>
        </form>
      </div>

      <div className="flex justify-between items-center mt-5 gap-3 text-sm">
        <TotalPayrollBox
          text="Total Employees"
          number={employees.length}
          border="indigo"
        />
        <TotalPayrollBox
          text="Basic Salary"
          currency="Rs."
          number={employees.reduce(
            (total, emp) => total + (emp.basicPay || 0),
            0
          )}
          border="blue"
        />
        <TotalPayrollBox
          text="Project Allowence"
          currency="Rs."
          number={6735217}
          border="green"
        />
        <TotalPayrollBox
          text="Car Allowence"
          currency="Rs."
          number={employees.reduce(
            (total, emp) => total + (emp.carAllowance || 0),
            0
          )}
          border="purple"
        />
        <TotalPayrollBox
          text="Total Payable"
          currency="Rs."
          number={67132432}
          border="red"
        />
      </div>

      <div className="border border-t-4 border-lime-700 rounded-2xl mt-5 p-2">
        <div className="flex p-2 gap-2 text-sm items-center">
          <LuCalculator size={15} color="green" />
          Employee Salary Calculation - October 2025
        </div>
        <div className="overflow-x-auto mt-5">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-gray-700 text-xs text-left">
                <th className="px-2 py-2">Employee ID</th>
                <th className="px-2 py-2">Employee Name</th>
                <th className="px-2 py-2">Designation</th>
                <th className="px-2 py-2">Working Days</th>
                <th className="px-2 py-2">Present</th>
                <th className="px-2 py-2">Absent</th>
                <th className="px-2 py-2">Leave</th>
                <th className="px-2 py-2">Basic Salary</th>
                <th className="px-2 py-2">Project Allow.</th>
                <th className="px-2 py-2">Car Allow.</th>
                <th className="px-2 py-2">Total Payable</th>
                <th className="px-2 py-2">Update</th>
              </tr>
            </thead>
            <tbody className="text-xs text-gray-600">
              {filteredEmployees.map((emp) => (
                <tr
                  key={emp.employeeId}
                  className="hover:bg-gray-50 transition-colors duration-200"
                >
                  <td className="px-3 py-3 border-t border-gray-200">
                    {emp.employeeId}
                  </td>
                  <td className="px-3 py-3 border-t border-gray-200">
                    {emp.employeeName}
                  </td>
                  <td className="px-3 py-3 border-t border-gray-200">
                    {emp.designation}
                  </td>
                  <td className="px-3 py-3 border-t border-gray-200">
                    {workingDays}
                  </td>
                  <td className="px-3 py-1 border-t border-gray-200">
                    {employees.length}
                  </td>
                  <td className="px-3 py-1 border-t border-gray-200">
                    {attendance.length}
                  </td>
                  <td className="px-3 py-3 border-t border-gray-200">
                    {employees.length - attendance.length}
                  </td>
                  <td className="px-3 py-3 border-t border-gray-200">
                    {(
                      (emp.basicPay / workingDays) *
                      employees.length
                    ).toFixed()}
                  </td>
                  <td className="px-3 py-3 border-t border-gray-200">
                    {emp.houseRent}
                  </td>
                  <td className="px-3 py-3 border-t border-gray-200">
                    {emp.carAllowance}
                  </td>
                  <td className="px-3 py-3 border-t border-gray-200">
                    {(
                      (emp.basicPay / workingDays) * employees.length +
                      emp.carAllowance +
                      emp.houseRent
                    ).toFixed(0)}
                  </td>
                  <td className="px-3 py-3 border-t border-gray-200">
                    <div className="flex justify-center items-center cursor-pointer text-white h-5 w-14 bg-green-600 rounded">
                      Update
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SalaryCalculation;
