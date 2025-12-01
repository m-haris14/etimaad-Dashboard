import React, { useState, useEffect } from "react";
import axios from "axios";

const AddDepartmentModal = ({ onClose, onDepartmentAdded }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [manager, setManager] = useState(""); // optional manager ID
  const [employees, setEmployees] = useState([]); // for manager dropdown
  const [loading, setLoading] = useState(false);

  // Fetch employees for manager selection
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get("http://localhost:5000/employee");
        setEmployees(res.data);
      } catch (err) {
        console.error("Error fetching employees:", err);
      }
    };
    fetchEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/department", {
        name,
        description,
        manager: manager || null, // convert empty string to null
      });
      onDepartmentAdded(res.data); // callback to refresh list
      onClose(); // close modal
    } catch (err) {
      console.error(err);
      alert("Failed to add department");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
      <div className="bg-stone-100 border border-t-4 border-blue-900 shadow-2xl p-6 rounded-xl w-full max-w-md">
        <h2 className="text-xl text-center font-bold mb-4">Add Department</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Department Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded"
            required
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 rounded"
          />
          <select
            value={manager}
            onChange={(e) => setManager(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Select Manager (optional)</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.employeeName}
              </option>
            ))}
          </select>
          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-stone-100 border rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-900 border text-white rounded hover:bg-blue-900"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDepartmentModal;
