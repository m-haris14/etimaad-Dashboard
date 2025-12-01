import { useState, useEffect } from "react";
import axios from "axios";

const SalaryAdvance = () => {
  const [employees, setEmployees] = useState([]);
  const [advances, setAdvances] = useState([]);
  const [formData, setFormData] = useState({
    employeeId: "",
    advanceAmount: "",
    advanceDate: "",
    monthlyDeduction: "",
    adjustmentType: "Salary",
    remarks: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:5000/employee")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:5000/advance")
      .then((res) => setAdvances(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/advance", formData);
      alert("Advance saved successfully!");
      const res = await axios.get("http://localhost:5000/advance");
      setAdvances(res.data);
      setFormData({
        employeeId: "",
        advanceAmount: "",
        advanceDate: "",
        monthlyDeduction: "",
        adjustmentType: "Salary",
        remarks: "",
      });
    } catch (err) {
      console.error("Error saving advance:", err);
      alert("Failed to save advance");
    }
  };

  const HandleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this advance record?"))
      return;

    try {
      await axios.delete(`http://localhost:5000/advance/${id}`);
      alert("Advance deleted successfully!");

      // Refresh data
      const res = await axios.get("http://localhost:5000/advance");
      setAdvances(res.data);
    } catch (err) {
      console.error("Error deleting advance:", err);
      alert("Failed to delete advance");
    }
  };

  return (
    <div>
      {/* Form */}
      <div className="border p-4 rounded-xl border-t-4 border-blue-950 mb-6">
        <p className="mb-3">Add New Salary Advance</p>
        <form
          onSubmit={handleSubmit}
          className="grid text-sm grid-cols-3 gap-4"
        >
          <div>
            <label>Employee*</label>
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

          <div>
            <label>Advance Amount</label>
            <input
              type="number"
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              placeholder="Enter Advance Amount"
              value={formData.advanceAmount}
              onChange={(e) =>
                setFormData({ ...formData, advanceAmount: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label>Advance Date</label>
            <input
              type="date"
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              value={formData.advanceDate}
              onChange={(e) =>
                setFormData({ ...formData, advanceDate: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label>Monthly Deduction</label>
            <input
              type="number"
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              value={formData.monthlyDeduction}
              placeholder="Enter Monthly Deduction"
              onChange={(e) =>
                setFormData({ ...formData, monthlyDeduction: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label>Adjustment Type</label>
            <select
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              value={formData.adjustmentType}
              onChange={(e) =>
                setFormData({ ...formData, adjustmentType: e.target.value })
              }
            >
              <option value="Monthly Installment">Monthly Installment</option>
              <option value="Special Return">Special Return</option>
            </select>
          </div>

          <div className="">
            <label>Remarks</label>
            <input
              type="text"
              className="w-full border border-stone-500 bg-stone-100 p-1 mt-2 rounded"
              placeholder="Enter Remarks"
              value={formData.remarks}
              onChange={(e) =>
                setFormData({ ...formData, remarks: e.target.value })
              }
            />
          </div>

          <div className="col-span-3 flex justify-end">
            <button
              type="submit"
              className="bg-blue-900 text-white px-4  py-2 rounded-lg mt-3"
            >
              + Add Advance
            </button>
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="border p-4 rounded-xl border-stone-400 mb-6">
        <div>Salary Advances Summary</div>
        <div className="text-xs text-stone-700">
          Total Advances: {advances.length} | Total Amount: Rs.{" "}
          {advances
            .reduce((total, item) => total + Number(item.advanceAmount || 0), 0)
            .toLocaleString()}
        </div>
        <table className="w-full text-xs mt-8">
          <thead>
            <tr className="bg-gray-100">
              <th className="border-b border-stone-300 p-2">Employee</th>
              <th className="border-b border-stone-300 p-2">Department</th>
              <th className="border-b border-stone-300 p-2"> Advance Date</th>
              <th className="border-b border-stone-300 p-2">Advance Amount</th>
              <th className="border-b border-stone-300 p-2">
                Monthly Deduction
              </th>
              <th className="border-b border-stone-300 p-2">Remaining</th>
              <th className="border-b border-stone-300 p-2">Type</th>
              <th className="border-b border-stone-300 p-2">Remarks</th>
              <th className="border-b border-stone-300 p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {advances.map((a) => (
              <tr className="text-center" key={a._id}>
                <td className="border-b border-stone-300 mt-2">
                  {a.employeeId?.employeeName}
                </td>
                <td className="border-b border-stone-300 p-2">
                  {a.employeeId?.department?.name}
                </td>
                <td className="border-b border-stone-300 p-2">
                  {new Date(a.advanceDate).toLocaleDateString()}
                </td>
                <td className="border-b border-stone-300 p-2">
                  Rs. {a.advanceAmount.toLocaleString()}
                </td>

                <td className="border-b border-stone-300 p-2 text-red-600">
                  Rs. {a.monthlyDeduction.toLocaleString()}
                </td>
                <td className="border-b border-stone-300 p-2 text-red-600">
                  Rs. {(a.advanceAmount - a.monthlyDeduction).toLocaleString()}
                </td>
                <td className="border-b border-stone-300 p-2">
                  <div className="bg-blue-950 p-1 text-white rounded-xl">
                    {a.adjustmentType}
                  </div>
                </td>
                <td className="border-b border-stone-300">{a.remarks}</td>
                <td className="border-b border-stone-300 p-2">
                  <div
                    className="rounded-xl bg-red-200 text-red-700 p-2 cursor-pointer"
                    onClick={() => HandleDelete(a._id)}
                  >
                    Delete
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalaryAdvance;
