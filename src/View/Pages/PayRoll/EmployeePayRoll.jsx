import EmpPayrollBox from "../../../Component/Payroll/EmpPayrollBox";
import { FaDollarSign } from "react-icons/fa";
import { FaArrowTrendDown, FaRegCircleCheck } from "react-icons/fa6";
import { LuWallet } from "react-icons/lu";

const EmployeePayRoll = () => {
  const records = [
    {
      month: "September 2025",
      grossSalary: 68000,
      deductions: 13200,
      netPay: 54800,
      status: "Paid",
    },
    {
      month: "August 2025",
      grossSalary: 63000,
      deductions: 12500,
      netPay: 50500,
      status: "Processed",
    },
    {
      month: "July 2025",
      grossSalary: 65500,
      deductions: 12800,
      netPay: 52700,
      status: "Reject",
    },
  ];
  return (
    <div>
      <div className="mb-6">
        <p className="text-2xl">PayRoll</p>
        <p className="text-md text-gray-500">
          View your salary details and download payslips
        </p>
      </div>
      <div className="flex gap-4 mb-6">
        <EmpPayrollBox
          icon={<FaDollarSign size={25} />}
          text="Current Month Salary"
          salary={43214324}
          currency="PKR. "
          color="text-blue-500 bg-blue-50"
        />
        <EmpPayrollBox
          icon={<FaArrowTrendDown size={25} />}
          text="Deduction"
          salary={32424}
          currency="PKR. "
          color="text-red-500 bg-red-50"
        />
        <EmpPayrollBox
          icon={<LuWallet size={25} />}
          text="Net Pay"
          salary={2342}
          currency="PKR. "
          color="text-green-500 bg-green-50"
        />
        <EmpPayrollBox
          icon={<FaRegCircleCheck size={25} />}
          text="Payment Status"
          salary="Proceed"
          color="text-purple-500 bg-purple-50"
        />
      </div>
      <div className="rounded-lg shadow p-4 mb-6">
        <p className="text-xl text-stone-700 mb-8">Current Month Breakdown</p>
        <div className="flex gap-12 mb-14">
          <div className="w-full flex flex-col gap-4">
            <b className="text-lg text-stone-800">Earnings</b>
            <div className="flex justify-between">
              <div>Basic Salary</div>
              <div>PKR. 33000</div>
            </div>
            <div className="flex justify-between">
              <div>Housing Allowance</div>
              <div>PKR. 329000</div>
            </div>
            <div className="flex justify-between">
              <div>Transport Allowance</div>
              <div>PKR. 327800</div>
            </div>
            <hr className="border-0 h-px bg-stone-400" />
            <div className="flex justify-between">
              <div>Total Earnings</div>
              <div>PKR. 320000</div>
            </div>
          </div>
          <div className="w-full flex flex-col gap-4">
            <b className="text-lg text-stone-800">Deductions</b>
            <div className="flex justify-between">
              <div>Tax</div>
              <div className="text-red-500">PKR. 33000</div>
            </div>
            <div className="flex justify-between">
              <div>Health Insurance</div>
              <div className="text-red-500">PKR. 329000</div>
            </div>
            <div className="flex justify-between">
              <div>Retirement Funds</div>
              <div className="text-red-500">PKR. 327800</div>
            </div>
            <hr className="border-0 h-px bg-stone-400" />
            <div className="flex justify-between">
              <div>Total Deductions</div>
              <div className="text-red-500">PKR. 320000</div>
            </div>
          </div>
        </div>
        <hr className="border-0 h-px bg-stone-300 mb-3" />
        <div className="flex justify-between">
          <div>Net Salary</div>
          <div className="text-blue-500">PKR. 33453000</div>
        </div>
      </div>
      <div className="rounded-lg shadow p-6 mb-6">
        <p className="mb-9">Monthly PayRoll History</p>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2 text-left text-gray-700">Month</th>
                <th className="px-4 py-2 text-left text-gray-700">
                  Gross Salary
                </th>
                <th className="px-4 py-2 text-left text-gray-700">
                  Deductions
                </th>
                <th className="px-4 py-2 text-left text-gray-700">Net pay</th>
                <th className="px-4 py-2 text-left text-gray-700">Status</th>
                <th className="px-4 py-2 text-left text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {records.map((record, index) => (
                <tr key={index} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-2 text-gray-700">{record.month}</td>
                  <td className="px-4 py-2 text-gray-700">
                    {record.grossSalary || "-"}
                  </td>
                  <td className="px-4 py-2 text-gray-700">
                    {record.deductions || "-"}
                  </td>
                  <td className="px-4 py-2 text-gray-700">{record.netPay}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        record.status === "Processed"
                          ? "bg-blue-100 text-blue-700"
                          : record.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    <button className="p-1 pr-3 pl-3 rounded-lg border border-blue-600 text-blue-600 text-sm">
                      Download PDF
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

export default EmployeePayRoll;
