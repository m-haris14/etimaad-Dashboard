import React from "react";

const LeaveTable = ({ records }) => {
  return (
    <div className="p-6 w-full">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 text-left text-gray-700">Type</th>
              <th className="px-4 py-2 text-left text-gray-700">From Date</th>
              <th className="px-4 py-2 text-left text-gray-700">To Date</th>
              <th className="px-4 py-2 text-left text-gray-700">Days</th>
              <th className="px-4 py-2 text-left text-gray-700">Status</th>
              <th className="px-4 py-2 text-left text-gray-700">Reason</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {records.map((record, index) => (
              <tr key={index} className="hover:bg-gray-50 transition">
                <td className="px-4 py-2 text-gray-700">{record.type}</td>
                <td className="px-4 py-2 text-gray-700">
                  {record.fromDate || "-"}
                </td>
                <td className="px-4 py-2 text-gray-700">
                  {record.toDate || "-"}
                </td>
                <td className="px-4 py-2 text-gray-700">{record.days}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      record.status === "Pending"
                        ? "bg-green-100 text-green-700"
                        : record.status === "Approved"
                        ? "bg-orange-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {record.status}
                  </span>
                </td>
                <td>{record.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaveTable;
