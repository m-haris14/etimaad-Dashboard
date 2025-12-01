import EmpAttendanceBox from "../../../Component/Attandence/EmpAttendanceBox";
import { IoDocumentTextOutline } from "react-icons/io5";
import {
  FaRegClock,
  FaRegCheckCircle,
  FaRegEye,
  FaRegTimesCircle,
} from "react-icons/fa";

const Application = () => {
  const data = [
    {
      id: 1,
      type: "Leave",
      title: "Annual Leave Request",
      date: "Oct 13, 2025",
      status: "Pending",
    },
    {
      id: 2,
      type: "Payroll",
      title: "Overtime Pay Correction",
      date: "Oct 10, 2025",
      status: "Processing",
    },
    {
      id: 3,
      type: "Document",
      title: "Employment Certificate Request",
      date: "Oct 8, 2025",
      status: "Approved",
    },
    {
      id: 4,
      type: "Leave",
      title: "Sick Leave",
      date: "Sep 15, 2025",
      status: "Approved",
    },
  ];

  const badgeStyles = {
    Pending: "bg-yellow-100 text-yellow-700",
    Processing: "bg-blue-100 text-blue-700",
    Approved: "bg-green-100 text-green-700",
  };
  return (
    <div>
      <div className="mb-6">
        <p className="text-2xl">Applications Log</p>
        <p className="text-md text-gray-500">
          Track all your submitted applications and their statuses
        </p>
      </div>
      <div className="flex gap-3 mb-6">
        <EmpAttendanceBox
          text="Total Applications"
          number={8}
          icon={<IoDocumentTextOutline size={25} />}
          color="bg-blue-50 text-blue-600"
        />
        <EmpAttendanceBox
          text="Pending"
          number={6}
          icon={<FaRegClock size={25} />}
          color="bg-yellow-50 text-yellow-600"
        />
        <EmpAttendanceBox
          text="Approved"
          number={2}
          icon={<FaRegCheckCircle size={25} />}
          color="bg-green-50 text-green-600"
        />
        <EmpAttendanceBox
          text="Rejected"
          number={1}
          icon={<FaRegTimesCircle size={25} />}
          color="bg-red-50 text-red-600"
        />
      </div>
      <div className="p-6 shadow rounded-lg flex justify-between mb-6">
        <form className="w-full flex gap-4">
          <div className="w-full rounded-lg bg-stone-200 p-2">
            <input type="text" />
          </div>
          <div className="w-full rounded-lg bg-stone-200 p-2">
            <input type="text" />
          </div>
          <div className="w-full rounded-lg bg-stone-200 p-2">
            <input type="text" />
          </div>
        </form>
      </div>
      <div>
        <div className="p-6 bg-white rounded-2xl shadow-md">
          <p className="mb-9">All Applications</p>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-left text-gray-600 border-b border-stone-300">
                <th className="pb-3">ID</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Title</th>
                <th className="pb-3">Date Submitted</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50 transition">
                  <td className="py-3">#{row.id}</td>
                  <td>
                    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm">
                      {row.type}
                    </span>
                  </td>
                  <td className="font-medium">{row.title}</td>
                  <td className="text-gray-600">{row.date}</td>
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        badgeStyles[row.status]
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td>
                    <button className="text-blue-600 hover:underline flex items-center gap-2">
                      <FaRegEye size={15} />
                      View
                    </button>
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

export default Application;
