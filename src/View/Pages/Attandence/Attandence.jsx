import { useState, useEffect } from "react";
import axios from "axios";
import AttandenceBox from "../../../Component/Attandence/attandenceBox";
import AttendanceCalendarModal from "../../../Component/Attandence/AttendanceCalendarModal";
import { FaSearch } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";

const Attandence = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [department, setDepartment] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [employeeDept, setEmployeeDept] = useState("");
  const [status, setStatus] = useState("Present");
  const [showAttandence, setShowAttandence] = useState(false);
  const [departmentOptions, setDepartmentOptions] = useState([]);
  const [existingCheckIn, setExistingCheckIn] = useState("");
  const [existingCheckOut, setExistingCheckOut] = useState("");
  const [calendarEmployee, setCalendarEmployee] = useState(null);

  const openCalendar = (emp) => setCalendarEmployee(emp);
  const closeCalendar = () => setCalendarEmployee(null);

  // Fetch all attendance and employees
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [attendanceRes, employeeRes] = await Promise.all([
          axios.get("http://localhost:5000/attendance"),
          axios.get("http://localhost:5000/employee"),
        ]);
        setAttendance(attendanceRes.data);
        setEmployees(employeeRes.data);

        const depts = [
          ...new Set(
            employeeRes.data.map((e) => e.department?.name).filter(Boolean)
          ),
        ];
        setDepartmentOptions(depts);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  // Refresh attendance after submit
  const refreshAttendance = async () => {
    try {
      const res = await axios.get("http://localhost:5000/attendance");
      setAttendance(res.data);
    } catch (error) {
      console.log("Error refreshing attendance:", error);
    }
  };

  // Update selected employee info & today's attendance
  useEffect(() => {
    const selected = employees.find((e) => e._id === selectedEmployeeId);
    if (selected) {
      setEmployeeName(selected.employeeName || "");
      setEmployeeDept(selected.department?.name || "");

      const today = new Date().toISOString().split("T")[0];
      const todayAttendance = attendance.find(
        (att) =>
          att.employee?._id === selectedEmployeeId &&
          new Date(att.date).toISOString().split("T")[0] === today
      );

      if (todayAttendance) {
        setExistingCheckIn(
          todayAttendance.checkIn
            ? new Date(todayAttendance.checkIn).toTimeString().slice(0, 5)
            : ""
        );
        setExistingCheckOut(
          todayAttendance.checkOut
            ? new Date(todayAttendance.checkOut).toTimeString().slice(0, 5)
            : ""
        );
        setStatus(todayAttendance.status || "Present");
      } else {
        setExistingCheckIn("");
        setExistingCheckOut("");
        setStatus("Present");
      }
    } else {
      setEmployeeName("");
      setEmployeeDept("");
      setExistingCheckIn("");
      setExistingCheckOut("");
    }
  }, [selectedEmployeeId, employees, attendance]);

  // Handle attendance submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedEmployeeId) return alert("Select an employee");

    const selectedEmployee = employees.find(
      (e) => e._id === selectedEmployeeId
    );
    if (!selectedEmployee) return alert("Invalid employee selected");

    const today = new Date().toISOString().split("T")[0];
    const checkInTime = e.target.checkIn?.value;
    const checkOutTime = e.target.checkOut?.value;

    const checkIn = checkInTime ? `${today}T${checkInTime}:00` : null;
    const checkOut = checkOutTime ? `${today}T${checkOutTime}:00` : null;

    try {
      const todayAttendance = attendance.find(
        (att) =>
          att.employee?._id === selectedEmployee._id &&
          new Date(att.date).toISOString().split("T")[0] === today
      );

      if (todayAttendance && !todayAttendance.checkOut) {
        await axios.patch(
          `http://localhost:5000/attendance/${todayAttendance._id}`,
          {
            checkOut,
            status: e.target.status.value,
            reason: e.target.reason.value,
          }
        );
      } else if (!todayAttendance) {
        await axios.post("http://localhost:5000/attendance", {
          employee: selectedEmployee._id,
          department: selectedEmployee.department?._id,
          checkIn,
          checkOut,
          status: e.target.status.value,
          reason: e.target.reason.value,
        });
      } else {
        return alert("Attendance already recorded for today");
      }

      alert("✅ Attendance saved successfully!");

      // 🔥 Refresh full attendance list so it updates instantly
      await refreshAttendance();

      setSelectedEmployeeId("");
      setExistingCheckIn("");
      setExistingCheckOut("");
      setStatus("Present");
    } catch (err) {
      console.error(err);
      alert("❌ Error saving attendance");
    }
  };

  const filteredAttendance = attendance.filter((record) => {
    const emp = record.employee || {};
    const matchesSearch =
      emp.employeeName?.toLowerCase().includes(searchInput.toLowerCase()) ||
      emp.employeeId?.toLowerCase().includes(searchInput.toLowerCase());
    const matchesDept =
      department === "All" || emp.department?.name === department;
    return matchesSearch && matchesDept;
  });

  const totalPresent = attendance.filter((a) => a.status === "Present").length;
  const totalAbsent = attendance.filter((a) => a.status === "Absent").length;
  const totalLate = attendance.filter((a) => a.status === "Late").length;

  const getStatusColor = (status) => {
    switch (status) {
      case "Present":
        return "text-green-600";
      case "Late":
        return "text-yellow-600";
      case "Absent":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="flex flex-col">
      <div className="self-start">
        <p className="text-xl font-medium text-stone-900">
          Employee Biodata Management
        </p>
        <p className="text-md text-gray-500">
          View and edit complete employee information using Employee ID
        </p>
      </div>
      {/* Summary Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 px-2 sm:px-6">
        <AttandenceBox
          text="Present Today"
          circle="rgb(94, 197, 94)"
          innerCircle="rgb(94, 197, 94)"
          boxColor="rgba(94, 197, 94, 0.2)"
          bdColor="rgba(94, 197, 94, 0.4)"
          number={totalPresent}
          numberColor="rgb(35, 95, 35)"
        />
        <AttandenceBox
          text="Late Arrivals"
          circle="rgb(239, 68, 68)"
          innerCircle="rgb(185, 28, 28)"
          boxColor="rgba(239, 68, 68, 0.2)"
          bdColor="rgba(239, 68, 68, 0.4)"
          number={totalLate}
          numberColor="rgb(120, 25, 25)"
        />
        <AttandenceBox
          text="Absent Today"
          circle="rgb(55, 65, 81)"
          innerCircle="rgb(55, 65, 81)"
          boxColor="rgba(55, 65, 81, 0.2)"
          bdColor="rgba(55, 65, 81, 0.4)"
          number={totalAbsent}
          numberColor="rgb(35, 45, 60)"
        />
      </div>

      {/* ---- REST UNCHANGED (your UI stays same) ---- */}

      {/* Form */}
      <div className="p-4 m-5 border border-gray-300 rounded-xl">
        <form onSubmit={handleSubmit}>
          <div
            className="flex justify-between cursor-pointer"
            onClick={() => setShowAttandence(!showAttandence)}
          >
            <div className="flex items-center">
              <div className="h-8 w-8 bg-blue-950 rounded-4xl flex justify-center items-center">
                <CiCalendar size={20} color="white" />
              </div>
              <div className="ml-3">
                <p className="text-md">Mark Your Attendance</p>
                <p className="text-sm text-gray-500">
                  Manually Mark Employees Attendance
                </p>
              </div>
            </div>
            <div>{showAttandence ? <IoIosArrowUp /> : <IoIosArrowDown />}</div>
          </div>

          {showAttandence && (
            <div className="grid grid-cols-4 gap-3 mt-3 items-center border border-gray-300 rounded-md px-3 py-2 bg-stone-100">
              <div className="flex flex-col text-sm">
                <label>Select Employee</label>
                <select
                  name="employeeId"
                  value={selectedEmployeeId}
                  onChange={(e) => setSelectedEmployeeId(e.target.value)}
                  className="border border-stone-300 rounded mt-2 p-2"
                >
                  <option disabled value="">
                    Select employee
                  </option>
                  {employees.map((emp) => (
                    <option key={emp._id} value={emp._id}>
                      {emp.employeeId} - {emp.employeeName} (
                      {emp.department?.name || "N/A"})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col text-sm">
                <label>Name</label>
                <input
                  type="text"
                  value={employeeName}
                  readOnly
                  className="border border-stone-300 rounded mt-2 p-2"
                />
              </div>

              <div className="flex flex-col text-sm">
                <label>Department</label>
                <input
                  type="text"
                  value={employeeDept}
                  readOnly
                  className="border border-stone-300 rounded mt-2 p-2"
                />
              </div>

              <div className="flex flex-col text-sm">
                <label>Status</label>
                <select
                  name="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="border border-stone-300 rounded mt-2 p-2"
                >
                  <option value="Present">Present</option>
                  <option value="Late">Late</option>
                  <option value="Absent">Absent</option>
                </select>
              </div>

              {(status === "Present" || status === "Late") && (
                <>
                  <div className="flex flex-col text-sm">
                    <label>Check In</label>
                    <input
                      type="time"
                      name="checkIn"
                      value={existingCheckIn}
                      onChange={(e) => setExistingCheckIn(e.target.value)}
                      className="border border-stone-300 rounded mt-2 p-2"
                    />
                  </div>

                  <div className="flex flex-col text-sm">
                    <label>Check Out</label>
                    <input
                      type="time"
                      name="checkOut"
                      value={existingCheckOut}
                      onChange={(e) => setExistingCheckOut(e.target.value)}
                      className="border border-stone-300 rounded mt-2 p-2"
                    />
                  </div>
                </>
              )}

              <div className="flex flex-col text-sm">
                <label>Reason</label>
                <input
                  type="text"
                  name="reason"
                  placeholder="State Reason"
                  className="border border-stone-300 rounded mt-2 p-2"
                />
              </div>

              <div className="flex flex-col text-sm justify-end">
                <button
                  type="submit"
                  className="w-full border text-white bg-[#003366] rounded mt-2 p-2"
                >
                  Submit
                </button>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Filters */}
      <div className="p-4 m-5 border border-gray-300 rounded-xl flex gap-4">
        <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 w-full bg-stone-100">
          <FaSearch className="text-gray-400 mr-2" size={14} />
          <input
            type="text"
            placeholder="Search by name or employee ID..."
            className="flex-1 border-none outline-none bg-transparent text-gray-700 placeholder-gray-400"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="w-[20%] border border-gray-300 rounded-md bg-stone-100 text-gray-700"
        >
          <option value="All">All Departments</option>
          {departmentOptions.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Attendance Table */}
      <div className="p-4 m-5 border border-gray-300 rounded-xl overflow-x-auto">
        <div className="flex justify-between mb-4">
          <p className="text-lg">Attendance Records</p>
          <div className="flex items-center gap-2">
            <CiCalendar size={20} />
            <p>
              {new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        <table className="w-full border-collapse text-sm text-gray-600">
          <thead>
            <tr className="text-gray-700 text-left">
              <th className="px-4 py-2">Employee ID</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Department</th>
              <th className="px-4 py-2">Check In</th>
              <th className="px-4 py-2">Check Out</th>
              <th className="px-4 py-2">Hours</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Reason</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttendance.length > 0 ? (
              filteredAttendance.map((record) => {
                const emp = record.employee || {};
                return (
                  <tr
                    key={record._id}
                    className="hover:bg-gray-50 transition-colors"
                    onClick={() => openCalendar(emp)}
                  >
                    <td className="px-4 py-3 border-t border-gray-200">
                      {emp.employeeId}
                    </td>
                    <td className="px-4 py-3 border-t border-gray-200">
                      {emp.employeeName}
                    </td>
                    <td className="px-4 py-3 border-t border-gray-200">
                      {emp.department?.name || "-"}
                    </td>
                    <td className="px-4 py-3 border-t border-gray-200">
                      {record.checkIn
                        ? new Date(record.checkIn).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })
                        : "-"}
                    </td>
                    <td className="px-4 py-3 border-t border-gray-200">
                      {record.checkOut
                        ? new Date(record.checkOut).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })
                        : "-"}
                    </td>
                    <td className="px-4 py-3 border-t border-gray-200">
                      {record.hours || "-"}
                    </td>
                    <td
                      className={`px-4 py-3 border-t border-gray-200 font-medium ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {record.status}
                    </td>
                    <td className="px-4 py-3 border-t border-gray-200">
                      {record.reason || "-"}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="8"
                  className="text-center py-4 border-t border-gray-200 text-gray-500"
                >
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {calendarEmployee && (
        <AttendanceCalendarModal
          employee={calendarEmployee}
          attendanceRecords={attendance}
          onClose={closeCalendar}
        />
      )}
    </div>
  );
};

export default Attandence;
