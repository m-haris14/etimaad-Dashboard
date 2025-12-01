import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaCarSide } from "react-icons/fa";
import { BsBagDashFill } from "react-icons/bs";
import { IoHome } from "react-icons/io5";
import { CiCreditCard1 } from "react-icons/ci";
import { SiTicktick } from "react-icons/si";

const LoanAdjustment = () => {
  const [employees, setEmployees] = useState([]);
  const [loans, setLoans] = useState([]);
  const [formData, setFormData] = useState({
    employeeId: "",
    loanType: "",
    totalLoan: "",
    loanStartDate: "",
    numInstallments: "",
    installmentAmount: "",
    remarks: "",
  });

  const [installmentInput, setInstallmentInput] = useState({});
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [statementLoan, setStatementLoan] = useState(null);

  const fetchLoans = async () => {
    try {
      const res = await axios.get("http://localhost:5000/loan");
      setLoans(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    axios
      .get("http://localhost:5000/employee")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));

    fetchLoans();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Convert installmentAmount to string with .00
      const payload = {
        ...formData,
        installmentAmount: Number(formData.installmentAmount).toFixed(2),
        totalLoan: Number(formData.totalLoan),
      };

      await axios.post("http://localhost:5000/loan", payload);
      alert("Loan record saved successfully!");
      fetchLoans();
      setFormData({
        employeeId: "",
        loanType: "",
        totalLoan: "",
        loanStartDate: "",
        numInstallments: "",
        installmentAmount: "",
        remarks: "",
      });
    } catch (err) {
      console.error("Error saving loan record:", err);
      alert("Failed to save loan record");
    }
  };

  const handleAddInstallment = async (id, amount) => {
    try {
      await axios.put(`http://localhost:5000/loan/${id}/addInstallment`, {
        amount,
      });
      fetchLoans();
      setInstallmentInput({ ...installmentInput, [id]: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to update installment count");
    }
  };

  const handleMarkPaid = async (id) => {
    try {
      await axios.put(`http://localhost:5000/loan/${id}/markPaid`);
      fetchLoans();
    } catch (err) {
      console.error(err);
      alert("Failed to mark loan as paid");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/loan/${id}`);
      fetchLoans();
      setDeleteConfirmId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to delete loan");
    }
  };

  const getLoanIcon = (type) => {
    switch (type) {
      case "Car Loan":
        return <FaCarSide className="text-blue-700 text-lg" />;
      case "Equipment Loan":
        return <BsBagDashFill className="text-blue-700 text-lg" />;
      case "Home Loan":
        return <IoHome className="text-blue-700 text-lg" />;
      case "other":
        return <CiCreditCard1 className="text-blue-700 text-lg" />;
      default:
        return null;
    }
  };

  return (
    <div>
      {/* Loan Form */}
      <div className="border p-4 rounded-xl border-t-4 border-blue-950 mb-6">
        <p className="mb-3">Add New Loan Advance</p>
        <form
          onSubmit={handleSubmit}
          className="grid text-sm grid-cols-3 gap-4"
        >
          {/* Employee Select */}
          <div>
            <label>Employee Name*</label>
            <select
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              value={formData.employeeId}
              onChange={(e) =>
                setFormData({ ...formData, employeeId: e.target.value })
              }
              required
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp._id}>
                  {emp.employeeId} - {emp.employeeName}
                </option>
              ))}
            </select>
          </div>

          {/* Loan Type */}
          <div>
            <label>Loan Type*</label>
            <select
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              value={formData.loanType}
              onChange={(e) =>
                setFormData({ ...formData, loanType: e.target.value })
              }
            >
              <option value="" disabled>
                Select Loan Type
              </option>
              <option value="Car Loan">Car Loan</option>
              <option value="Home Loan">Home Loan</option>
              <option value="Equipment Loan">Equipment Loan</option>
              <option value="other">other</option>
            </select>
          </div>

          {/* Total Loan */}
          <div>
            <label>Total Loan Amount*</label>
            <input
              type="number"
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              placeholder="Enter loan amount"
              value={formData.totalLoan}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  totalLoan: e.target.value,
                  installmentAmount:
                    e.target.value && formData.numInstallments
                      ? Number(
                          (e.target.value / formData.numInstallments).toFixed(2)
                        )
                      : 0,
                })
              }
              required
            />
          </div>

          {/* Loan Start Date */}
          <div>
            <label>Loan Start Date*</label>
            <input
              type="date"
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              value={formData.loanStartDate}
              onChange={(e) =>
                setFormData({ ...formData, loanStartDate: e.target.value })
              }
              required
            />
          </div>

          {/* Number of Installments */}
          <div>
            <label>Number of Installments*</label>
            <input
              type="number"
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              placeholder="e.g., 12, 24"
              value={formData.numInstallments}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  numInstallments: e.target.value,
                  installmentAmount:
                    formData.totalLoan && e.target.value
                      ? Number((formData.totalLoan / e.target.value).toFixed(2))
                      : 0,
                })
              }
              required
            />
          </div>

          {/* Installment Amount */}
          <div>
            <label>Installment Amount*</label>
            <input
              type="number"
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              value={formData.installmentAmount || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  installmentAmount: parseFloat(e.target.value),
                })
              }
              readOnly
            />
          </div>

          {/* Remarks */}
          <div className="col-span-3">
            <label>Remarks / Comments</label>
            <input
              type="text"
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              placeholder="Enter loan details, term, interest rate etc..."
              value={formData.remarks}
              onChange={(e) =>
                setFormData({ ...formData, remarks: e.target.value })
              }
            />
          </div>

          {/* Submit */}
          <div className="col-span-3 flex justify-end">
            <button
              type="submit"
              className="bg-blue-900 text-white px-4 py-2 rounded-lg mt-3"
            >
              + Add Loan
            </button>
          </div>
        </form>
      </div>

      {/* Loan Table */}
      <div className="overflow-x-auto">
        <div className="grid grid-cols-2 gap-4">
          {loans.map((loan) => {
            const progress =
              (loan.installmentsPaid / loan.numInstallments) * 100 || 0;
            const remaining =
              loan.totalLoan -
              loan.installmentsPaid * Number(loan.installmentAmount);

            return (
              <div
                key={loan._id}
                className={`flex gap-3 flex-col rounded-xl w-full p-5 border ${
                  loan.isPaid
                    ? "bg-green-100 border-green-600"
                    : "bg-stone-50 border-stone-400"
                }`}
              >
                {/* Header */}
                <div className="w-full flex justify-between text-sm">
                  <div className="flex gap-3 justify-center items-center">
                    <div className="p-2 bg-blue-100 rounded-xl">
                      {getLoanIcon(loan.loanType)}
                    </div>
                    <div>
                      <div>{loan.employeeId?.employeeName}</div>
                      <div className="text-xs">
                        {loan.employeeId?.employeeId}
                      </div>
                    </div>
                  </div>
                  <div>{loan.loanType}</div>
                </div>

                {/* Info */}
                <div className="grid grid-cols-2">
                  <div className="w-full p-3">
                    <div className="text-xs">Total Amount</div>
                    <div>PKR. {Number(loan.totalLoan).toFixed(2)}</div>
                  </div>
                  <div className="w-full p-3">
                    <div className="text-xs">Installment Amount</div>
                    <div>PKR. {Number(loan.installmentAmount).toFixed(2)}</div>
                  </div>
                  <div className="w-full p-3">
                    <div className="text-xs">Start Date</div>
                    <div>
                      {new Date(loan.loanStartDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="w-full p-3">
                    <div className="text-xs">Remaining Balance</div>
                    <div>PKR. {remaining.toFixed(2)}</div>
                  </div>
                </div>

                {/* Progress */}
                <div className="px-3 pb-2">
                  <div className="text-xs mb-1">
                    Progress: {loan.installmentsPaid}/{loan.numInstallments}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        loan.isPaid ? "bg-green-600" : "bg-blue-600"
                      }`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="p-3 bg-stone-200 rounded-xl">
                  <div className="text-xs pb-2">Remarks:</div>
                  <div>{loan.remarks || "-"}</div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-2 h-full">
                  {!loan.isPaid ? (
                    <div className="flex flex-col md:flex-row gap-2 items-center h-full">
                      <button
                        onClick={() =>
                          handleAddInstallment(
                            loan._id,
                            Number(installmentInput[loan._id] || 1)
                          )
                        }
                        className="w-full bg-blue-700 text-white px-3 py-1 rounded text-xs"
                      >
                        + Add Installment
                      </button>
                      <button
                        onClick={() => handleMarkPaid(loan._id)}
                        className="w-full bg-green-700 text-white px-3 py-1 rounded text-xs"
                      >
                        Mark as Paid
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2 items-center">
                      <div className="w-full flex gap-3">
                        <button
                          onClick={() => setDeleteConfirmId(loan._id)}
                          className="w-full bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-xs"
                        >
                          Delete
                        </button>
                        <button
                          className="w-full bg-gray-600 text-white px-3 py-1 rounded text-xs"
                          onClick={() => setStatementLoan(loan)}
                        >
                          Statement
                        </button>
                      </div>
                      <div className="w-full flex items-center gap-2 bg-green-300 p-2 rounded-xl text-green-900 font-semibold">
                        <SiTicktick /> Loan Fully Paid
                      </div>
                    </div>
                  )}
                </div>

                {/* Delete Confirm */}
                {deleteConfirmId === loan._id && (
                  <div className="fixed inset-0 bg-opacity-30 flex justify-center border border-stone-600 items-center">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-80">
                      <p className="mb-4 text-center text-sm">
                        Are you sure you want to delete this loan?
                      </p>
                      <div className="flex justify-between">
                        <button
                          className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
                          onClick={() => handleDelete(loan._id)}
                        >
                          Yes, Delete
                        </button>
                        <button
                          className="bg-gray-400 text-white px-4 py-1 rounded hover:bg-gray-500"
                          onClick={() => setDeleteConfirmId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Statement Modal */}
      {statementLoan && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-lg font-semibold mb-4">Loan Statement</h2>
            <p>
              <strong>Employee:</strong>{" "}
              {statementLoan.employeeId?.employeeName}
            </p>
            <p>
              <strong>Loan Type:</strong> {statementLoan.loanType}
            </p>
            <p>
              <strong>Total Loan:</strong> PKR{" "}
              {Number(statementLoan.totalLoan).toFixed(2)}
            </p>
            <p>
              <strong>Installments Paid:</strong>{" "}
              {statementLoan.installmentsPaid}/{statementLoan.numInstallments}
            </p>
            <p>
              <strong>Remaining:</strong> PKR{" "}
              {(
                Number(statementLoan.totalLoan) -
                statementLoan.installmentsPaid *
                  Number(statementLoan.installmentAmount)
              ).toFixed(2)}
            </p>
            <p>
              <strong>Installment Amount:</strong> PKR{" "}
              {Number(statementLoan.installmentAmount).toFixed(2)}
            </p>
            <p>
              <strong>Remarks:</strong> {statementLoan.remarks || "-"}
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                onClick={() => setStatementLoan(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoanAdjustment;
