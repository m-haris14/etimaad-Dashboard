import React, { useState, useEffect } from "react";
import { CiCalendar } from "react-icons/ci";
import { TiTick } from "react-icons/ti";
import { ImCross } from "react-icons/im";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import axios from "axios";
import RejectPopup from "../../../Component/Leave/RejectPopup";

const Leaves = () => {
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [employeeDept, setEmployeeDept] = useState("");
  const [showLeave, setShowLeave] = useState(false);
  const [formData, setFormData] = useState({
    leaveType: "",
    fromDate: "",
    toDate: "",
    reason: "",
  });

  const [showRejectPopup, setShowRejectPopup] = useState(false);
  const [currentRejectId, setCurrentRejectId] = useState(null);

  // Fetch employees and leaves
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [leaveRes, employeeRes] = await Promise.all([
          axios.get("http://localhost:5000/leave"),
          axios.get("http://localhost:5000/employee"),
        ]);

        const leavesWithEmpData = leaveRes.data.map((leave) => ({
          ...leave,
          employeeName: leave.employee ? leave.employee.employeeName : "N/A",
          department: leave.employee ? leave.employee.department : "N/A",
          duration: calculateDuration(leave.fromDate, leave.toDate),
        }));

        setEmployees(employeeRes.data);
        setLeaves(leavesWithEmpData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  // Autofill name and dept
  useEffect(() => {
    const selected = employees.find((e) => e._id === selectedEmployeeId);
    if (selected) {
      setEmployeeName(selected.employeeName);
      setEmployeeDept(selected.department?.name);
    } else {
      setEmployeeName("");
      setEmployeeDept("");
    }
  }, [selectedEmployeeId, employees]);

  const calculateDuration = (fromDate, toDate) => {
    const from = new Date(fromDate);
    const to = new Date(toDate);
    const diffTime = to - from;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "text-green-600";
      case "Rejected":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const updateLeaveStatus = async (id, action, reason = "") => {
    try {
      const newStatus = action === "approve" ? "Approved" : "Rejected";
      await axios.put(`http://localhost:5000/leave/${id}`, {
        status: newStatus,
        rejectReason: reason,
      });

      setLeaves((prev) =>
        prev.map((lv) =>
          lv._id === id
            ? { ...lv, status: newStatus, rejectReason: reason }
            : lv
        )
      );
    } catch (error) {
      console.error("Error updating leave:", error);
    }
  };

  const handleRejectClick = (id) => {
    setCurrentRejectId(id);
    setShowRejectPopup(true);
  };

  const handleConfirmReject = (reason) => {
    updateLeaveStatus(currentRejectId, "reject", reason);
    setShowRejectPopup(false);
    setCurrentRejectId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !selectedEmployeeId ||
      !formData.leaveType ||
      !formData.fromDate ||
      !formData.toDate
    ) {
      alert("Please fill all required fields!");
      return;
    }

    try {
      const newLeave = {
        employee: selectedEmployeeId,
        leaveType: formData.leaveType,
        fromDate: formData.fromDate,
        toDate: formData.toDate,
        rejectReason: "",
        status: "Pending",
      };

      const res = await axios.post("http://localhost:5000/leave", newLeave);

      const emp = employees.find((e) => e._id === selectedEmployeeId);

      setLeaves((prev) => [
        ...prev,
        {
          ...res.data,
          employeeName: emp ? emp.employeeName : "N/A",
          department: emp ? emp.department : "N/A",
          duration: calculateDuration(formData.fromDate, formData.toDate),
        },
      ]);

      setFormData({ leaveType: "", fromDate: "", toDate: "", reason: "" });
      setSelectedEmployeeId("");
      setEmployeeName("");
      setEmployeeDept("");
      alert("Leave added successfully!");
    } catch (error) {
      console.error("Error adding leave:", error);
    }
  };

  return (
    <div className="flex flex-col">
      <div>
        <h1 className="text-xl font-bold">Leave Management</h1>
        <p className="text-gray-500 mb-4">
          IT Department - Manage subordinate leave requests and view your leave
          details.
        </p>
      </div>

      {/* Add Leave Form */}
      <div className="p-4 border border-stone-400 rounded-xl">
        <form onSubmit={handleSubmit}>
          <div
            className="flex justify-between cursor-pointer"
            onClick={() => setShowLeave(!showLeave)}
          >
            <div className="flex items-center">
              <div className="h-8 w-8 bg-blue-950 rounded-full flex justify-center items-center text-stone-100">
                <CiCalendar size={20} />
              </div>
              <div className="ml-3">
                <p className="text-md font-medium">Add Employee Leave</p>
                <p className="text-sm text-gray-500">
                  Manually add your employee’s leave
                </p>
              </div>
            </div>
            <div>{showLeave ? <IoIosArrowUp /> : <IoIosArrowDown />}</div>
          </div>

          {showLeave && (
            <div className="grid grid-cols-4 gap-3 mt-3 border p-4 rounded-md bg-stone-100">
              <div className="flex flex-col text-sm">
                <label>Employee</label>
                <select
                  value={selectedEmployeeId}
                  onChange={(e) => setSelectedEmployeeId(e.target.value)}
                  className="border rounded mt-2 p-2"
                >
                  <option value="">Select employee</option>
                  {employees.map((emp) => (
                    <option key={emp._id} value={emp._id}>
                      {emp.employeeId} - {emp.employeeName}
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
                  className="border rounded mt-2 p-2"
                />
              </div>
              <div className="flex flex-col text-sm">
                <label>Department</label>
                <input
                  type="text"
                  value={employeeDept}
                  readOnly
                  className="border rounded mt-2 p-2"
                />
              </div>

              <div className="flex flex-col text-sm">
                <label>Leave Type</label>
                <select
                  value={formData.leaveType}
                  onChange={(e) =>
                    setFormData({ ...formData, leaveType: e.target.value })
                  }
                  className="border rounded mt-2 p-2"
                >
                  <option value="">Select Type</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Annual Leave">Annual Leave</option>
                </select>
              </div>

              <div className="flex flex-col text-sm">
                <label>From Date</label>
                <input
                  type="date"
                  value={formData.fromDate}
                  onChange={(e) =>
                    setFormData({ ...formData, fromDate: e.target.value })
                  }
                  className="border rounded mt-2 p-2"
                />
              </div>
              <div className="flex flex-col text-sm">
                <label>To Date</label>
                <input
                  type="date"
                  value={formData.toDate}
                  onChange={(e) =>
                    setFormData({ ...formData, toDate: e.target.value })
                  }
                  className="border rounded mt-2 p-2"
                />
              </div>

              <div className="flex flex-col justify-end">
                <button
                  type="submit"
                  className="bg-[#003366] text-white rounded p-2 mt-2"
                >
                  Submit
                </button>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Pending Count */}
      <div className="flex items-center gap-4 p-4 border border-orange-300 rounded-xl mt-4 bg-orange-50">
        <div className="bg-orange-600 h-12 w-12 rounded-full flex justify-center items-center text-white font-semibold">
          {leaves.filter((l) => l.status === "Pending").length}
        </div>
        <div>
          <p className="font-semibold">Pending Leave Requests</p>
          <p className="text-gray-600">
            You have {leaves.filter((l) => l.status === "Pending").length} leave
            requests waiting for approval.
          </p>
        </div>
      </div>

      {/* Leave Table */}
      <div className="flex flex-col mt-6 rounded-xl border border-stone-400 p-5">
        <b>Subordinate Leave Requests</b>
        <div className="overflow-x-auto mt-4">
          <table className="w-full">
            <thead>
              <tr className="text-gray-700 text-md text-left">
                <th className="px-4 py-2">Employee Name</th>
                <th className="px-4 py-2">Department</th>
                <th className="px-4 py-2">Leave Type</th>
                <th className="px-4 py-2">From Date</th>
                <th className="px-4 py-2">To Date</th>
                <th className="px-4 py-2">Duration</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-600">
              {leaves.map((lv) => {
                const emp = employees.find((e) => e._id === lv.employee);

                return (
                  <tr
                    key={lv._id}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    {/* Employee Name */}
                    <td className="px-2 py-3 border-t border-stone-300 text-gray-700 font-medium">
                      {emp ? emp.employeeName : "N/A"}
                    </td>

                    {/* Department */}
                    <td className="px-2 py-3 border-t border-stone-300 text-gray-600">
                      {emp ? emp.department?.name : "N/A"}
                    </td>

                    {/* Leave Type */}
                    <td className="px-2 py-3 border-t border-stone-300 text-gray-600">
                      {lv.leaveType}
                    </td>

                    {/* From Date */}
                    <td className="px-2 py-3 border-t border-stone-300 text-gray-600">
                      {lv.fromDate}
                    </td>

                    {/* To Date */}
                    <td className="px-2 py-3 border-t border-stone-300 text-gray-600">
                      {lv.toDate}
                    </td>

                    {/* Duration */}
                    <td className="px-2 py-3 border-t border-stone-300 text-gray-600">
                      {calculateDuration(lv.fromDate, lv.toDate)} days
                    </td>

                    {/* Status / Actions */}
                    <td className="px-2 py-3 border-t border-stone-300">
                      {lv.status === "Pending" ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateLeaveStatus(lv._id, "approve")}
                            className="h-7 w-7 bg-green-600 hover:bg-green-700 text-white flex justify-center items-center rounded transition"
                          >
                            <TiTick size={18} />
                          </button>
                          <button
                            onClick={() => handleRejectClick(lv._id)}
                            className="h-7 w-7 bg-red-700 hover:bg-red-800 text-white flex justify-center items-center rounded transition"
                          >
                            <ImCross size={10} />
                          </button>
                        </div>
                      ) : (
                        <div className={`rounded ${getStatusColor(lv.status)}`}>
                          {lv.status}
                          {lv.rejectReason && (
                            <span className="block text-xs text-gray-500 italic mt-1">
                              ({lv.rejectReason})
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reject Popup */}
      <RejectPopup
        onConfirm={handleConfirmReject}
        isOpen={showRejectPopup}
        onClose={() => setShowRejectPopup(false)}
      />
    </div>
  );
};

export default Leaves;
