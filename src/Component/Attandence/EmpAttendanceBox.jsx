import React from "react";

const EmpAttendanceBox = ({ text, number, icon, color }) => {
  return (
    <div className="w-full rounded-xl p-6 shadow flex gap-3">
      <div className="flex items-center">
        <p className={`rounded-lg ${color} p-2`}>{icon}</p>
      </div>
      <div className="flex flex-col">
        <div className="text-gray-500">{text}</div>
        <div>{number}</div>
      </div>
    </div>
  );
};

export default EmpAttendanceBox;
