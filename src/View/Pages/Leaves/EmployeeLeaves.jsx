import React from "react";
import EmpAttendanceBox from "../../../Component/Attandence/EmpAttendanceBox";
import { SlCalender } from "react-icons/sl";
import { LuClock9 } from "react-icons/lu";
import LeaveTable from "../../../Component/Leave/LeaveTable";

const EmployeeLeaves = () => {
  const records = [
    {
      type: "Annual Leave",
      fromDate: "Oct 20, 2025",
      toDate: "Oct 22, 2025",
      days: 3,
      status: "Pending",
      reason: "Family vacation",
    },
    {
      type: "Sick Leave",
      fromDate: "Sep 15, 2025",
      toDate: "Sep 16, 2025",
      days: 2,
      status: "Approved",
      reason: "Medical appointment",
    },
    {
      type: "Annual Leave",
      fromDate: "Aug 10, 2025",
      toDate: "Aug 10, 2025",
      days: 1,
      status: "Rejected",
      reason: "Personal matters",
    },
  ];
  return (
    <div>
      <div className="flex justify-between mr-4">
        <div className="mb-6">
          <p className="text-2xl">Leave Management</p>
          <p className="text-md text-gray-500">
            Apply for leave and track your leave history
          </p>
        </div>
        <div>
          <button className="mr-4 p-2 pl-4 pr-4 rounded-xl bg-blue-600 text-white">
            + Apply For Leave
          </button>
        </div>
      </div>
      <div className="flex gap-4 mr-4">
        <EmpAttendanceBox
          text="Total Leaves Taken"
          number="11 Days"
          icon={<SlCalender size={20} />}
          color="bg-red-50 text-red-600"
        />
        <EmpAttendanceBox
          text="Leaves Remaining"
          number="24 Days"
          icon={<LuClock9 size={20} />}
          color="bg-green-50 text-green-600"
        />
      </div>
      <div className="rounded-lg p-5 mt-8 shadow bg-white mb-5 mr-4">
        <p className="mb-5">Leave History</p>
        <div>
          <LeaveTable records={records} />
        </div>
      </div>
    </div>
  );
};

export default EmployeeLeaves;
