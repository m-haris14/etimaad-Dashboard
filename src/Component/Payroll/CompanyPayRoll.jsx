import { useState, useEffect, useRef } from "react";
import { FaLongArrowAltLeft } from "react-icons/fa";
import TotalPayrollBox from "./TotalPayrollBox";
import axios from "axios";

const CompanyPayRoll = ({ onClick }) => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [department, setDepartment] = useState("All");
  const [city, setCity] = useState("All");
  const [month, setMonth] = useState("All");
  const [year, setYear] = useState("All");
  const [searchInput, setSearchInput] = useState("");

  const allColumns = [
    { key: "employeeId", label: "Employee ID" },
    { key: "employeeName", label: "Name" },
    { key: "department", label: "Department" },
    { key: "designation", label: "Designation" },
    { key: "basicPay", label: "Basic Pay" },
    { key: "houseRent", label: "House Rent" },
    { key: "utilities", label: "Utilities" },
    { key: "grossSalary", label: "Gross Salary" },
    { key: "tax", label: "Tax Rate" },
    { key: "incomeTax", label: "Income Tax" },
    { key: "deductions", label: "Deductions" },
    { key: "netPay", label: "Net Pay" },
    { key: "status", label: "Status" },
    { key: "actions", label: "Actions" },
  ];

  const [visibleColumns, setVisibleColumns] = useState(
    allColumns.map((col) => col.key)
  );

  // Dropdown control
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  const handleColumnToggle = (key) => {
    if (visibleColumns.includes(key)) {
      setVisibleColumns(visibleColumns.filter((v) => v !== key));
    } else {
      setVisibleColumns([...visibleColumns, key]);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch employees
  useEffect(() => {
    axios
      .get("http://localhost:5000/salary")
      .then((res) => {
        setEmployees(res.data);
        setFilteredEmployees(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Fetch departments
  useEffect(() => {
    axios
      .get("http://localhost:5000/department")
      .then((res) => setDepartments(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Dynamic filtering
  useEffect(() => {
    const results = employees.filter((emp) => {
      const employee = emp.employeeId || {};
      const matchesSearch =
        (employee.employeeName || "")
          .toLowerCase()
          .includes(searchInput.toLowerCase()) ||
        (employee.employeeId || "")
          .toLowerCase()
          .includes(searchInput.toLowerCase());
      const matchesDept =
        department === "All" ||
        (employee.department?.name || "") === department;
      const matchesCity = city === "All" || (emp.city || "") === city;
      const matchesMonth = month === "All" || emp.month === month;
      const matchesYear = year === "All" || emp.year === year;

      return (
        matchesSearch &&
        matchesDept &&
        matchesCity &&
        matchesMonth &&
        matchesYear
      );
    });

    setFilteredEmployees(results);
  }, [employees, department, city, month, year, searchInput]);

  // Totals
  const totalEmployees = filteredEmployees.length;
  const totalGrossSalary = filteredEmployees.reduce(
    (sum, emp) => sum + (emp.employeeId?.grossSalary || 0),
    0
  );
  const totalNetPay = filteredEmployees.reduce(
    (sum, emp) => sum + (emp.netPay || 0),
    0
  );
  const totalDeductions = filteredEmployees.reduce(
    (sum, emp) => sum + (emp.deduction || 0),
    0
  );

  const getCellColor = (colKey, value) => {
    if (colKey === "status") {
      if (value === "Paid") return "text-green-600 font-semibold";
      if (value === "Pending") return "text-red-600 font-semibold";
    }
    if (colKey === "deductions") return "text-red-600 font-semibold";
    if (colKey === "netPay") return "text-green-600 font-semibold";
    return "";
  };

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center pr-5">
        <div>
          <p className="text-xl font-semibold">Company Payroll Overview</p>
          <p className="text-gray-500">
            Complete company payroll analysis and management
          </p>
        </div>
        <div
          onClick={onClick}
          className="border text-sm border-gray-200 bg-stone-100 w-34 p-2 rounded-lg flex justify-center gap-3 items-center cursor-pointer"
        >
          <FaLongArrowAltLeft size={20} />
          Back to Menu
        </div>
      </div>

      {/* Filters + Column Selector */}
      <div className="border border-t-4 border-[#003366] rounded-2xl mt-6 p-4 flex flex-col justify-center gap-4">
        <div className="flex justify-between gap-4 w-full">
          <div className="flex w-full flex-col">
            <label className="text-sm">Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="border rounded-lg p-1"
            >
              <option value="All">All Departments</option>
              {departments.map((dept) => (
                <option key={dept._id} value={dept.name}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex w-full flex-col">
            <label className="text-sm">City</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="border rounded-lg p-1"
            >
              <option value="All">All Cities</option>
              <option value="Lahore">Lahore</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Karachi">Karachi</option>
              <option value="Peshawar">Peshawar</option>
              <option value="Multan">Multan</option>
            </select>
          </div>

          <div className="flex w-full flex-col">
            <label className="text-sm">Month</label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="border rounded-lg p-1"
            >
              <option value="All">All Months</option>
              {[
                "January",
                "February",
                "March",
                "April",
                "May",
                "June",
                "July",
                "August",
                "September",
                "October",
                "November",
                "December",
              ].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="flex w-full flex-col">
            <label className="text-sm">Year</label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="border rounded-lg p-1"
            >
              <option value="All">All Years</option>
              <option value="2023">2023</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>
          </div>

          <div className="flex w-full flex-col flex-1">
            <label className="text-sm">Search</label>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by Name or ID"
              className="border rounded-lg p-1"
            />
          </div>
        </div>

        <div className="flex flex-col relative w-40">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="border border-gray-300 bg-blue-900 text-white rounded px-3 py-1 text-sm flex justify-between items-center"
          >
            Select Columns
            <span className="ml-2">{dropdownOpen ? "▲" : "▼"}</span>
          </button>

          {dropdownOpen && (
            <div
              ref={dropdownRef}
              className="absolute top-full left-0 border bg-white shadow p-2 rounded mt-1 max-h-60 overflow-y-auto w-full z-10"
            >
              {allColumns.map((col) => (
                <label
                  key={col.key}
                  className="flex items-center gap-2 py-1 px-2 hover:bg-gray-100 rounded cursor-pointer text-sm"
                >
                  <input
                    type="checkbox"
                    checked={visibleColumns.includes(col.key)}
                    onChange={() => handleColumnToggle(col.key)}
                  />
                  {col.label}
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Summary Boxes */}
      <div className="flex justify-between items-center mt-5 gap-5">
        <TotalPayrollBox
          text="Total Employees"
          number={totalEmployees}
          border="#003366"
        />
        <TotalPayrollBox
          text="Total Gross Salary"
          currency="Rs."
          number={totalGrossSalary.toLocaleString()}
          border="red"
        />
        <TotalPayrollBox
          text="Total Net Pay"
          currency="Rs."
          number={totalNetPay.toLocaleString()}
          border="green"
        />
        <TotalPayrollBox
          text="Total Deductions"
          currency="Rs."
          number={totalDeductions.toLocaleString()}
          border="indigo"
        />
      </div>

      {/* Employee Table */}
      <div className="border border-t-4 border-[#003366] rounded-2xl mt-6 p-2 overflow-x-auto">
        <table className="w-full border-collapse text-xs text-gray-600">
          <thead>
            <tr className="text-left text-gray-700">
              {allColumns
                .filter((col) => visibleColumns.includes(col.key))
                .map((col) => (
                  <th key={col.key} className="px-2 py-1">
                    {col.label}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp._id} className="hover:bg-gray-50">
                {allColumns
                  .filter((col) => visibleColumns.includes(col.key))
                  .map((col) => {
                    let value;
                    switch (col.key) {
                      case "employeeId":
                        value = emp.employeeId?.employeeId || "";
                        break;
                      case "employeeName":
                        value = emp.employeeId?.employeeName || "";
                        break;
                      case "department":
                        value = emp.employeeId?.department?.name || "";
                        break;
                      case "designation":
                        value = emp.employeeId?.designation || "";
                        break;
                      case "basicPay":
                        value = emp.employeeId?.basicPay || 0;
                        break;
                      case "houseRent":
                        value = emp.employeeId?.houseRent || 0;
                        break;
                      case "utilities":
                        value = emp.employeeId?.utilities || 0;
                        break;
                      case "grossSalary":
                        value = emp.employeeId?.grossSalary || 0;
                        break;
                      case "tax":
                        value = emp.employeeId?.tax || 0;
                        break;
                      case "incomeTax":
                        value = emp.employeeId?.incomeTax || 0;
                        break;
                      case "deductions":
                        value = emp.deduction || 0;
                        break;
                      case "netPay":
                        value = emp.netPay || 0;
                        break;
                      case "status":
                        value = emp.status || "Pending";
                        break;
                      default:
                        value = "";
                    }
                    return (
                      <td
                        key={col.key}
                        className={`px-2 py-1 border-t ${getCellColor(
                          col.key,
                          value
                        )}`}
                      >
                        {col.key === "actions" ? (
                          <button
                            className="border px-2 py-1 rounded hover:bg-gray-100"
                            onClick={() => window.print()}
                          >
                            Print
                          </button>
                        ) : (
                          value
                        )}
                      </td>
                    );
                  })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CompanyPayRoll;
