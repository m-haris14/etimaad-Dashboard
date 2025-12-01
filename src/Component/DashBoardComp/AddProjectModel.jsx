import React, { useState, useEffect } from "react";
import axios from "axios";

const AddProjectModal = ({ isOpen, onClose }) => {
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [employees, setEmployees] = useState([]);
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [department, setDepartment] = useState("");

  // Fetch all employees with populated department
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get("http://localhost:5000/employee");
        setEmployees(res.data);
      } catch (err) {
        console.error("Error fetching employees", err);
      }
    };
    fetchEmployees();
  }, []);

  // Auto-set department if all selected employees are in same department
  useEffect(() => {
    if (selectedEmployees.length > 0) {
      const selectedDepts = selectedEmployees
        .map((id) => employees.find((emp) => emp._id === id)?.department)
        .filter(Boolean);
      const uniqueDepts = [...new Set(selectedDepts.map((d) => d._id))];
      setDepartment(uniqueDepts.length === 1 ? uniqueDepts[0] : "");
    } else {
      setDepartment("");
    }
  }, [selectedEmployees, employees]);

  const handleCheckboxChange = (employeeId) => {
    if (selectedEmployees.includes(employeeId)) {
      setSelectedEmployees(selectedEmployees.filter((id) => id !== employeeId));
    } else {
      setSelectedEmployees([...selectedEmployees, employeeId]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/project", {
        projectName,
        description,
        startDate,
        endDate,
        employees: selectedEmployees,
        department,
      });

      // Reset form
      setProjectName("");
      setDescription("");
      setStartDate("");
      setEndDate("");
      setSelectedEmployees([]);
      setDepartment("");
      onClose();
    } catch (err) {
      console.error("Error adding project", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
      <div className="bg-white p-6 shadow-2xl border-2 border-t-6 border-blue-900 rounded-lg w-[50%] max-h-[85vh] overflow-auto">
        <h2 className="text-2xl font-semibold text-center text-blue-900 mb-4">
          Add Project
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="flex flex-col w-full">
              <label>Project Name</label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="inputField border p-2 rounded"
                required
              />
            </div>
            <div className="flex flex-col w-full">
              <label>Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="inputField border p-2 rounded"
              />
            </div>
            <div className="flex flex-col w-full">
              <label>End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="inputField border p-2 rounded"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="inputField border p-2 rounded"
            />
          </div>

          <div className="flex flex-col">
            <label>Assign Employees</label>
            <div className="max-h-40 overflow-auto border p-2 rounded">
              {employees.map((emp) => (
                <div key={emp._id} className="flex items-center gap-2 mb-1">
                  <input
                    type="checkbox"
                    value={emp._id}
                    checked={selectedEmployees.includes(emp._id)}
                    onChange={() => handleCheckboxChange(emp._id)}
                  />
                  <span>
                    {emp.employeeName}{" "}
                    {emp.department ? `(${emp.department.name})` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {department && (
            <div className="text-sm text-gray-600">
              Auto-selected Department:{" "}
              {employees.find(
                (emp) =>
                  selectedEmployees.includes(emp._id) &&
                  emp.department?._id === department
              )?.department?.name || "Multiple Departments"}
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProjectModal;
