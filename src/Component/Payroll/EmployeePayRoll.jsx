import { useState } from "react";
import { FaLongArrowAltLeft } from "react-icons/fa";
import axios from "axios";
import { RiFileList3Line } from "react-icons/ri";

const EmployeePayRoll = ({ onClick }) => {
  const currentMonth = new Date().toLocaleString("default", { month: "long" });
  const currentYear = new Date().getFullYear();

  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);
  const [searchInput, setSearchInput] = useState("");
  const [employeeData, setEmployeeData] = useState(null); // only one record

  // 🧠 Function to search and filter
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return alert("Please enter Employee Name or ID");

    try {
      const res = await axios.get("http://localhost:5000/salary");
      const data = res.data;

      const found = data.find((emp) => {
        const employee = emp.employeeId || {};

        const matchesSearch =
          (employee.employeeName || "")
            .toLowerCase()
            .includes(searchInput.toLowerCase()) ||
          (employee.employeeId || "")
            .toLowerCase()
            .includes(searchInput.toLowerCase());

        // Extract month/year from the date field
        const empDate = new Date(emp.date);
        const empMonth = empDate.toLocaleString("default", { month: "long" });
        const empYear = empDate.getFullYear();

        const matchesMonth = empMonth === month;
        const matchesYear = empYear === Number(year);

        return matchesSearch && matchesMonth && matchesYear;
      });

      if (!found) {
        setEmployeeData(null);
        alert("No payroll found for this employee in selected month/year");
      } else {
        setEmployeeData(found);
      }
    } catch (error) {
      console.error("Error fetching employee payroll:", error);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center pr-5">
        <div>
          <p className="text-xl font-semibold">Employee Payroll Details</p>
          <p className="text-gray-500">
            View individual employee payroll and print salary slip
          </p>
        </div>
        <div
          onClick={onClick}
          className="border text-sm border-gray-200 bg-stone-100 w-34 p-2 rounded-lg flex justify-center gap-3 items-center cursor-pointer"
        >
          <FaLongArrowAltLeft size={20} />
          <p>Back to Menu</p>
        </div>
      </div>

      {/* 🔍 Search Form */}
      <div className="border border-t-4 border-[#003366] rounded-2xl mt-6 p-4">
        <form className="flex flex-col gap-4" onSubmit={handleSearch}>
          <div className="flex justify-between items-center">
            {/* Employee Search */}
            <div className="w-full flex flex-col p-2 gap-2">
              <label htmlFor="search" className="text-sm font-medium">
                Search Employee
              </label>
              <input
                className="border rounded-lg p-2 text-sm w-full"
                type="text"
                id="search"
                placeholder="Enter Name or Employee ID"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>

            {/* Month */}
            <div className="w-1/2 flex flex-col p-2 gap-2">
              <label htmlFor="month" className="text-sm font-medium">
                Month
              </label>
              <select
                className="border rounded-lg p-2 text-sm"
                id="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
              >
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

            {/* Year */}
            <div className="w-1/2 flex flex-col p-2 gap-2">
              <label htmlFor="year" className="text-sm font-medium">
                Year
              </label>
              <select
                className="border rounded-lg p-2 text-sm"
                id="year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                {[2023, 2024, 2025].map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="bg-[#003366] text-white px-4 py-2 rounded-lg text-sm self-start"
          >
            Search Payroll
          </button>
        </form>
      </div>

      {!employeeData ? (
        <div className="flex mt-7 w-full p-7 flex-col items-center justify-center text-gray-500 border border-t-4 border-lime-800 rounded-2xl">
          <RiFileList3Line size={88} />
          <p className="text-lg mt-3">
            Search for an employee to load payroll data
          </p>
          <p className="text-sm mt-1">
            Enter a valid Employee Name or ID, then click “Search Payroll”
          </p>
        </div>
      ) : (
        <>
          <div className="border border-t-4 border-[#003366] rounded-2xl mt-6 p-6">
            <p className="mb-5">Employee Information</p>
            <div className="gap-4 grid grid-cols-3 text-xs ">
              <div className="w-full">
                <p className="text-stone-800">Employee Name</p>
                <p className="text-sm">
                  {employeeData.employeeId?.employeeName}
                </p>
              </div>
              <div className="w-full">
                <p className="text-stone-800">Employee ID</p>
                <p className="text-sm">{employeeData.employeeId?.employeeId}</p>
              </div>
              <div className="w-full">
                <p className="text-stone-800">Designation</p>
                <p className="text-sm">
                  {employeeData.employeeId?.designation}
                </p>
              </div>
              <div className="w-full">
                <p className="text-stone-800">Department</p>
                <p className="text-sm">
                  {employeeData.employeeId?.department?.name || "N/A"}
                </p>
              </div>
              <div className="w-full">
                <p className="text-stone-800">Project</p>
                <p className="text-sm">
                  {employeeData.employeeId?.projectName}
                </p>
              </div>
              <div className="w-full">
                <p className="text-stone-800">location</p>
                <p className="text-sm">{employeeData.employeeId?.location}</p>
              </div>
              <div className="w-full">
                <p className="text-stone-800">Reporting To</p>
                <p className="text-sm">{employeeData.employeeId?.reportTo}</p>
              </div>
              <div className="w-full">
                <p className="text-stone-800">Payroll Period</p>
                <p className="text-sm">{employeeData.date}</p>
              </div>
              <div className="w-full">
                <p className="text-stone-800">Status</p>
                <p className="text-sm">{employeeData.status}</p>
              </div>
            </div>
          </div>
          <div className="border border-t-4 border-[#003366] rounded-2xl mt-6 p-6">
            <p className="mb-5">Salary BreakDown</p>
            <div className="">
              <div className="flex justify-between border-b p-2">
                <div className="font-semibold">Salary Component</div>
                <div className="font-semibold">
                  Amount({employeeData.employeeId?.salaryCurrancy})
                </div>
              </div>
              <div className="flex justify-between p-2 mt-3">
                <div className="">Basic Pay</div>
                <div className="">{employeeData.employeeId?.basicPay}</div>
              </div>
              <div className="flex justify-between p-2">
                <div className="">House Rent</div>
                <div className="">{employeeData.employeeId?.houseRent}</div>
              </div>
              <div className="flex justify-between p-2">
                <div className="">Utilities</div>
                <div className="">{employeeData.employeeId?.utilities}</div>
              </div>
              <div className="flex justify-between p-2 pb-3 border-b">
                <div className="">Gross Salary</div>
                <div className="">{employeeData.employeeId?.grossSalary}</div>
              </div>
              <div className="flex justify-between p-2 mt-2">
                <div className="">Tax Rate</div>
                <div className="">{employeeData.employeeId?.tax}</div>
              </div>
              <div className="flex justify-between p-2 text-red-600">
                <div className="">Income Tax</div>
                <div className="">({employeeData.employeeId?.incomeTax})</div>
              </div>
              <div className="flex justify-between p-2 text-red-600">
                <div className="">Other Deductions</div>
                <div className="">({employeeData.deduction})</div>
              </div>
              <div className="flex justify-between bg-green-100 mt-2 text-green-600 p-2 border-t">
                <div className="">
                  Net Salary ({employeeData.employeeId?.salaryCurrancy})
                </div>
                <div className="">({employeeData.netPay})</div>
              </div>
            </div>

            <div className="mt-6 rounded-xl p-3 bg-blue-100">
              Remarks: {"  "}
              {employeeData.deductionReason}
            </div>
          </div>

          <div className="border border-t-4 border-[#003366] rounded-2xl mt-6 p-6 flex justify-between">
            <div>
              <p>Payroll Splitting Mechanism</p>
              <p className="text-sm text-stone-700">
                Manage salary chargeability and car contribution splits
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="w-full">
                <p className="text-xs  text-stone-800">Employee ID</p>
                <p className="">{employeeData.employeeId?.employeeId}</p>
              </div>
              <div className="w-full">
                <p className="text-xs text-stone-800">Employee Name</p>
                <p className="">{employeeData.employeeId?.employeeName}</p>
              </div>
              <div className="w-full">
                <p className="text-xs text-stone-800">Base Salary</p>
                <p className="">
                  Rs. {employeeData.employeeId?.basicPay.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default EmployeePayRoll;
