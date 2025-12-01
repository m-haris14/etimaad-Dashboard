import React from "react";

const AttendanceTable = ({ records }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-4xl mx-auto">
      <h2 className="text-lg mb-6">Daily Attendance Records</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 text-left text-gray-700">Date</th>
              <th className="px-4 py-2 text-left text-gray-700">Check-In</th>
              <th className="px-4 py-2 text-left text-gray-700">Check-Out</th>
              <th className="px-4 py-2 text-left text-gray-700">Hours</th>
              <th className="px-4 py-2 text-left text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {records.map((record, index) => (
              <tr key={index} className="hover:bg-gray-50 transition">
                <td className="px-4 py-2 text-gray-700">{record.date}</td>
                <td className="px-4 py-2 text-gray-700">
                  {record.checkIn || "-"}
                </td>
                <td className="px-4 py-2 text-gray-700">
                  {record.checkOut || "-"}
                </td>
                <td className="px-4 py-2 text-gray-700">{record.hours}h</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      record.status === "Present"
                        ? "bg-green-100 text-green-700"
                        : record.status === "Late"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {record.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceTable;
