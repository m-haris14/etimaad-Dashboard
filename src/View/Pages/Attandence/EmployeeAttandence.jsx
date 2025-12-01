import React from "react";
import EmpAttendanceBox from "../../../Component/Attandence/EmpAttendanceBox";
import { SlCalender } from "react-icons/sl";
import { FaRegCheckCircle, FaRegTimesCircle } from "react-icons/fa";
import { IoIosInformationCircleOutline } from "react-icons/io";
import AttendanceTable from "../../../Component/Attandence/AttendanceTable";
import AttendenceGraph from "../../../Component/EmployeeDashboard/AttendenceGraph";

const EmployeeAttandence = () => {
  const records = [
    {
      date: "Oct 13, 2025",
      checkIn: "09:00 AM",
      checkOut: "06:00 PM",
      hours: 9.0,
      status: "Present",
    },
    {
      date: "Oct 12, 2025",
      checkIn: "09:15 AM",
      checkOut: "06:05 PM",
      hours: 8.8,
      status: "Late",
    },
    {
      date: "Oct 11, 2025",
      checkIn: "08:55 AM",
      checkOut: "06:00 PM",
      hours: 9.1,
      status: "Present",
    },
  ];
  return (
    <div className="w-full pr-8">
      <div className="mb-6">
        <p className="text-3xl">Attendance</p>
        <p className="text-md text-gray-500">
          Track your daily attendance and work hours
        </p>
      </div>
      <div className="flex gap-6 mb-6">
        <EmpAttendanceBox
          text="Total days"
          number={27}
          icon={<SlCalender size={20} />}
          color="bg-blue-50 text-blue-600"
        />
        <EmpAttendanceBox
          text="Present"
          number={24}
          icon={<FaRegCheckCircle size={20} />}
          color="bg-green-50 text-green-600"
        />
        <EmpAttendanceBox
          text="Absent"
          number={2}
          icon={<FaRegTimesCircle size={20} />}
          color="bg-red-50 text-red-600"
        />
        <EmpAttendanceBox
          text="Late Arrival"
          number={1}
          icon={<IoIosInformationCircleOutline size={20} />}
          color="bg-orange-50 text-orange-600"
        />
      </div>
      <div className="flex mb-6 gap-3">
        <div className="bg-white shadow-lg rounded-xl p-6 w-[70%]">
          <p className="mb-8">30-Day Trend</p>
          <div className="w-full">
            <AttendenceGraph />
          </div>
        </div>
        <div className="w-full">
          <AttendanceTable records={records} />
        </div>
      </div>
    </div>
  );
};

export default EmployeeAttandence;
