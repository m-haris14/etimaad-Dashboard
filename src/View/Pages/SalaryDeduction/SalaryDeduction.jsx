import { useState, useEffect } from "react";
import axios from "axios";
import { RiFileList3Line } from "react-icons/ri";

const SalaryDeduction = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [otherDeduction, setOtherDeduction] = useState(0);
  const [reason, setReason] = useState("");
  const [loanInstallment, setLoanInstallment] = useState(0);
  const [advanceDeduction, setAdvanceDeduction] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:5000/employee")
      .then((response) => setEmployees(response.data))
      .catch((error) => console.error("Error fetching employees:", error));
  }, []);

  useEffect(() => {
    if (!selectedId) return;

    const fetchLoanAndAdvance = async () => {
      try {
        // Fetch active loan
        const loanRes = await axios.get(
          `http://localhost:5000/loan/employee/${selectedId}`
        );
        setLoanInstallment(
          loanRes.data ? Math.round(loanRes.data.installmentAmount) : 0
        );

        // Fetch advances
        const advanceRes = await axios.get(
          `http://localhost:5000/advance/employee/${selectedId}`
        );
        const totalAdvance =
          advanceRes.data && advanceRes.data.length > 0
            ? advanceRes.data.reduce(
                (sum, adv) => sum + adv.monthlyDeduction,
                0
              )
            : 0;
        setAdvanceDeduction(totalAdvance);
      } catch (error) {
        console.error("Error fetching loan or advance:", error);
      }
    };

    fetchLoanAndAdvance();
  }, [selectedId]);

  const selectedEmployee = employees.find((emp) => emp._id === selectedId);

  const incomeTax = selectedEmployee
    ? selectedEmployee.incomeTax.toFixed(2)
    : 0;
  const carAllowance = selectedEmployee
    ? selectedEmployee.carAllowance.toFixed(2)
    : 0;
  const eobi = selectedEmployee
    ? (selectedEmployee.basicPay * 0.01).toFixed(2)
    : 0;

  const totalDeduction = selectedEmployee
    ? Number(eobi) +
      Number(carAllowance) +
      Number(incomeTax) +
      Number(otherDeduction) +
      Number(loanInstallment) +
      Number(advanceDeduction)
    : 0;

  const grossSalary = selectedEmployee ? selectedEmployee.grossSalary : 0;
  const netPay = selectedEmployee ? grossSalary - totalDeduction : 0;

  const handleSaveSalary = async () => {
    if (!selectedEmployee) return;

    const payload = {
      employeeId: selectedEmployee._id,
      netPay: netPay,
      deduction: totalDeduction,
      status: "Paid",
      deductionReason: reason,
    };

    try {
      // Save salary
      await axios.post("http://localhost:5000/salary", payload);

      // Increment loan installment if loan exists
      if (loanInstallment > 0) {
        await axios.patch(
          `http://localhost:5000/loan/${selectedEmployee._id}/addInstallment`
        );
      }

      alert("Salary saved and loan installment updated successfully!");
      setOtherDeduction(0);
      setReason("");
      setSelectedId("");
      setLoanInstallment(0);
      setAdvanceDeduction(0);
    } catch (error) {
      console.error("Error saving salary or updating loan:", error);
      alert("Failed to save salary or update loan.");
    }
  };

  return (
    <div className="flex items-center justify-center flex-col">
      <div className="self-start">
        <p className="text-xl font-medium text-stone-900">
          Employee Biodata Management
        </p>
        <p className="text-md text-gray-500">
          View and edit complete employee information using Employee ID
        </p>
      </div>

      {/* Employee ID Dropdown */}
      <div className="mt-7 p-5 w-[95%] border border-t-4 border-lime-800 rounded-2xl flex items-center justify-center">
        <div className="w-[97%] flex items-center justify-center flex-col">
          <p className="self-start">Employee ID *</p>
          <select
            className="w-[99%] border-0 bg-gray-200 h-9 mt-2 rounded-lg text-gray-600 p-2 select-dropdown"
            name="employeeId"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            <option value="">Select employee to load data</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.employeeId || emp.employeeName || "Unnamed"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-8 w-full flex justify-center">
        {!selectedEmployee ? (
          <div className="flex mt-7 w-[95%] p-7 flex-col items-center justify-center text-gray-500 border border-t-4 border-lime-800 rounded-2xl">
            <RiFileList3Line size={88} />
            <p className="text-lg mt-3">Salary Deductions & Authorization</p>
            <p className="text-sm mt-1">
              Manage monthly salary deductions and generate authorized payroll
              slips
            </p>
          </div>
        ) : (
          <div className="w-[95%] flex flex-col ">
            {/* Employee Info */}
            <div className="mt-7 p-5 w-full rounded-2xl text-white text-xs bg-[#003366] flex items-center justify-around">
              <div className="flex flex-col gap-2">
                <div className="">Employee Name</div>
                <div className="text-lg">{selectedEmployee.employeeName}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="">Designation</div>
                <div className="text-lg">{selectedEmployee.designation}</div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="">Department</div>
                <div className="text-lg">
                  {selectedEmployee.department.name}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="">Employee ID</div>
                <div className="text-lg">{selectedEmployee.employeeId}</div>
              </div>
            </div>

            {/* Salary Breakdown */}
            <div className="flex flex-col gap-4 w-full border border-stone-300 rounded mt-5 p-6">
              <p>Salary Breakdown</p>
              <div className="w-full flex justify-between gap-3">
                <div className="h-20 w-full bg-blue-100 p-3 rounded-lg flex flex-col justify-center items-center">
                  <div className="text-xs">Basic Pay</div>
                  <div className="text-lg">Rs. {selectedEmployee.basicPay}</div>
                </div>
                <div className="h-20 w-full bg-green-100 p-3 rounded-lg flex flex-col justify-center items-center">
                  <div className="text-xs">House Rent</div>
                  <div className="text-lg">
                    Rs. {selectedEmployee.houseRent}
                  </div>
                </div>
                <div className="h-20 w-full bg-purple-100 p-3 rounded-lg flex flex-col justify-center items-center">
                  <div className="text-xs">Utilities</div>
                  <div className="text-lg">
                    Rs. {selectedEmployee.utilities}
                  </div>
                </div>
                <div className="h-20 w-full bg-yellow-100 p-3 rounded-lg flex flex-col justify-center items-center">
                  <div className="text-xs">Gross Salary</div>
                  <div className="text-lg">
                    Rs. {selectedEmployee.grossSalary}
                  </div>
                </div>
              </div>
            </div>

            {/* Deductions */}
            <div className="flex flex-col gap-4 w-full border border-stone-300 rounded mt-5 p-6">
              <p>Deductions</p>
              <form className="w-full grid grid-cols-2 gap-4 p-3 text-xs">
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="EOBI">
                    EOBI Contribution (1% of Basic Pay)
                  </label>
                  <input
                    id="EOBI"
                    name="EOBI"
                    type="number"
                    value={eobi}
                    readOnly
                    className="inputField focus:ring-2"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="carContribution">
                    Car Contribution
                  </label>
                  <input
                    id="carContribution"
                    name="carContribution"
                    type="number"
                    value={carAllowance}
                    readOnly
                    className="inputField focus:ring-2"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="incomeTax">
                    Income Tax (Progressive)
                  </label>
                  <input
                    id="incomeTax"
                    name="incomeTax"
                    type="number"
                    value={incomeTax}
                    readOnly
                    className="inputField focus:ring-2"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="loanInstallment">
                    Loan Installment
                  </label>
                  <input
                    id="loanInstallment"
                    type="number"
                    value={loanInstallment}
                    readOnly
                    className="inputField focus:ring-2"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="advanceDeduction">
                    Advance Deduction
                  </label>
                  <input
                    id="advanceDeduction"
                    type="number"
                    value={advanceDeduction}
                    readOnly
                    className="inputField focus:ring-2"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-semibold" htmlFor="other">
                    Other Deduction
                  </label>
                  <input
                    id="other"
                    name="other"
                    type="number"
                    onChange={(e) => setOtherDeduction(e.target.value)}
                    className="inputField focus:ring-2"
                  />
                </div>
                <div className="flex flex-col gap-2 col-span-2">
                  <label className="font-semibold" htmlFor="reason">
                    Other Deduction Reason / Notes
                  </label>
                  <input
                    id="reason"
                    name="reason"
                    type="text"
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="e.g., Loan, Advance, or Other"
                    className="inputField focus:ring-2"
                  />
                </div>
              </form>
            </div>

            {/* Summary */}
            <div className="flex flex-col gap-4 w-full border border-stone-300 rounded mt-5 p-6">
              <p>Summary</p>
              <div className="flex w-full justify-between gap-4">
                <div className="w-full rounded-xl border p-4 border-red-200 flex gap-3 flex-col">
                  <div className="text-sm">Total Deduction</div>
                  <div className="text-3xl text-red-600">
                    {selectedEmployee.salaryCurrancy} {totalDeduction}
                  </div>
                  <div>
                    <table className="w-full">
                      <tbody className="flex flex-col items-center gap-2 text-xs w-full">
                        <tr className="w-full flex justify-between">
                          <td>EOBI:</td>
                          <td>
                            {selectedEmployee.salaryCurrancy} {eobi}
                          </td>
                        </tr>
                        <tr className="w-full flex justify-between">
                          <td>Car:</td>
                          <td>
                            {selectedEmployee.salaryCurrancy} {carAllowance}
                          </td>
                        </tr>
                        <tr className="w-full flex justify-between">
                          <td>Tax:</td>
                          <td>
                            {selectedEmployee.salaryCurrancy} {incomeTax}
                          </td>
                        </tr>
                        <tr className="w-full flex justify-between">
                          <td>Loan:</td>
                          <td>
                            {selectedEmployee.salaryCurrancy} {loanInstallment}
                          </td>
                        </tr>
                        <tr className="w-full flex justify-between">
                          <td>Advance:</td>
                          <td>
                            {selectedEmployee.salaryCurrancy} {advanceDeduction}
                          </td>
                        </tr>
                        <tr className="w-full flex justify-between">
                          <td>Other:</td>
                          <td>
                            {selectedEmployee.salaryCurrancy} {otherDeduction}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="w-full rounded-xl border p-4 border-blue-200 flex gap-3 flex-col">
                  <div className="text-sm">Gross Salary</div>
                  <div className="text-3xl text-blue-600">
                    {selectedEmployee.salaryCurrancy} {grossSalary}
                  </div>
                </div>
                <div className="w-full rounded-xl border p-4 border-green-200 flex gap-3 flex-col">
                  <div className="text-sm">Net Pay</div>
                  <div className="text-3xl text-green-600">
                    {selectedEmployee.salaryCurrancy} {netPay}
                  </div>
                  <div className="text-xs">After All Deductions</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-4">
              <button
                onClick={handleSaveSalary}
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                Save Salary
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalaryDeduction;
