import { useState, useEffect, useContext, useRef } from "react";
import { TfiAnnouncement } from "react-icons/tfi";
import axios from "axios";
import ModelBox from "../../../Component/Announcements/ModelBox";
import { AuthContext } from "../../Layout/AuthContext";

const Announcements = () => {
  const { user, token } = useContext(AuthContext);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [announcements, setAnnouncements] = useState([]);
  const [editAnnouncement, setEditAnnouncement] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [targetType, setTargetType] = useState("all");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [employeeDropdownOpen, setEmployeeDropdownOpen] = useState(false);
  const employeeDropdownRef = useRef(null);

  // Fetch initial data
  useEffect(() => {
    fetchAnnouncements();
    fetchDepartments();
    fetchEmployees();
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        employeeDropdownRef.current &&
        !employeeDropdownRef.current.contains(e.target)
      ) {
        setEmployeeDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get("http://localhost:5000/announcement", {
        headers: { Authorization: `Bearer ${token}` },
      });

      let visible = res.data;

      if (!user || user.designation !== "Admin") {
        visible = res.data.filter((ann) => {
          if (ann.targetType === "all") return true;
          if (ann.targetType === "department" && user.department) {
            return String(ann.targetValue) === String(user.department);
          }
          if (ann.targetType === "employee" && Array.isArray(ann.targetValue)) {
            return ann.targetValue.map(String).includes(String(user._id));
          }
          return false;
        });
      }

      setAnnouncements(visible);
    } catch (err) {
      console.error("Error fetching announcements:", err);
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/department");
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/employee");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (selectedDepartment) {
      const filtered = employees.filter(
        (emp) => emp.department?._id === selectedDepartment
      );
      setFilteredEmployees(filtered);
    } else {
      setFilteredEmployees([]);
    }
  }, [selectedDepartment, employees]);

  // ----- ADD ANNOUNCEMENT -----
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    let targetValue = null;
    if (targetType === "department") targetValue = selectedDepartment;
    if (targetType === "employee") targetValue = selectedEmployees;

    const data = {
      title: formData.get("title"),
      category: formData.get("category"),
      priority: formData.get("priority"),
      author: formData.get("author"),
      content: formData.get("content"),
      mail: formData.get("mail"),
      targetType: targetType,
      targetValue: targetValue,
    };

    try {
      const res = await axios.post("http://localhost:5000/announcement", data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 200 || res.status === 201) {
        alert("Announcement added successfully!");
        setAnnouncements([...announcements, res.data]);
        setAddModalOpen(false);
        e.target.reset();
        setTargetType("all");
        setSelectedDepartment("");
        setSelectedEmployees([]);
      } else {
        alert("Failed to add announcement");
      }
    } catch (error) {
      console.error("Error submitting announcement:", error);
    }
  };

  // ----- UPDATE ANNOUNCEMENT -----
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editAnnouncement) return;

    const formData = new FormData(e.target);

    let targetValue = null;
    if (targetType === "department") targetValue = selectedDepartment;
    if (targetType === "employee") targetValue = selectedEmployees;

    const data = {
      title: formData.get("title"),
      category: formData.get("category"),
      priority: formData.get("priority"),
      author: formData.get("author"),
      content: formData.get("content"),
      mail: formData.get("mail"),
      targetType: targetType,
      targetValue: targetValue,
    };

    try {
      const res = await axios.put(
        `http://localhost:5000/announcement/${editAnnouncement._id}`,
        data,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 200) {
        alert("Announcement updated successfully!");
        setAnnouncements(
          announcements.map((ann) =>
            ann._id === editAnnouncement._id ? { ...ann, ...res.data } : ann
          )
        );
        setEditModalOpen(false);
        setEditAnnouncement(null);
        setTargetType("all");
        setSelectedDepartment("");
        setSelectedEmployees([]);
      } else {
        alert("Failed to update announcement");
      }
    } catch (error) {
      console.error("Error updating announcement:", error);
    }
  };

  // ----- DELETE ANNOUNCEMENT -----
  const handleDelete = async () => {
    if (!editAnnouncement) return;
    if (!window.confirm("Are you sure you want to delete this announcement?"))
      return;

    try {
      const res = await axios.delete(
        `http://localhost:5000/announcement/${editAnnouncement._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 200) {
        alert("Announcement deleted successfully!");
        setAnnouncements(
          announcements.filter((ann) => ann._id !== editAnnouncement._id)
        );
        setEditModalOpen(false);
        setEditAnnouncement(null);
      } else {
        alert("Failed to delete announcement");
      }
    } catch (error) {
      console.error("Error deleting announcement:", error);
    }
  };

  // ----- UI Helpers -----
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";
      case "Medium":
        return "bg-yellow-100 text-yellow-700";
      case "Low":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // ----- FORM JSX -----
  const renderForm = (announcement) => (
    <div className="flex flex-col h-full justify-between items-center border border-gray-300 rounded-md px-3 py-1 w-full bg-stone-100">
      <div className="w-full grid grid-cols-4 gap-3 mt-3">
        <div className="flex w-full text-sm flex-col col-span-2">
          <label>Announcement Title*</label>
          <input
            name="title"
            defaultValue={announcement?.title || ""}
            placeholder="Enter Announcement Title"
            className="w-full border border-stone-300 rounded mt-2 p-2"
          />
        </div>

        <div className="flex text-sm flex-col col-span-2">
          <label>Announcement Content</label>
          <input
            name="content"
            defaultValue={announcement?.content || ""}
            placeholder="Enter the Announcement Message..."
            className="w-full border border-stone-300 rounded mt-2 p-2"
          />
        </div>

        <div className="flex w-full text-sm flex-col">
          <label>Category</label>
          <select
            name="category"
            defaultValue={announcement?.category || "General"}
            className="w-full border border-stone-300 rounded mt-2 p-2"
          >
            <option value="General">General</option>
            <option value="Holiday">Holiday</option>
            <option value="Event">Event</option>
            <option value="Policy">Policy</option>
            <option value="Award">Award</option>
            <option value="Safety">Safety</option>
          </select>
        </div>

        <div className="flex w-full text-sm flex-col">
          <label>Priority</label>
          <select
            name="priority"
            defaultValue={announcement?.priority || "Low"}
            className="w-full border border-stone-300 rounded mt-2 p-2"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="flex w-full text-sm flex-col">
          <label>Author</label>
          <select
            name="author"
            defaultValue={announcement?.author || "HR Department"}
            className="w-full border border-stone-300 rounded mt-2 p-2"
          >
            <option value="Admin">Admin</option>
            <option value="HR Department">HR Department</option>
            <option value="Payroll Department">Payroll Department</option>
          </select>
        </div>

        <div className="flex w-full text-sm flex-col">
          <label>Send To</label>
          <select
            value={targetType}
            onChange={(e) => {
              setTargetType(e.target.value);
              setSelectedDepartment("");
              setSelectedEmployees([]);
            }}
            className="w-full border border-stone-300 rounded mt-2 p-2"
          >
            <option value="all">All Employees</option>
            <option value="department">Specific Department</option>
            <option value="employee">Single/Multiple Employee</option>
          </select>
        </div>

        {(targetType === "department" || targetType === "employee") && (
          <div className="flex w-full text-sm flex-col">
            <label>Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full border border-stone-300 rounded mt-2 p-2"
            >
              <option value="">Select Department</option>
              {departments.map((dep) => (
                <option key={dep._id} value={dep._id}>
                  {dep.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {targetType === "employee" && selectedDepartment && (
          <div className="flex w-full text-sm flex-col relative">
            <label>Select Employees</label>
            <div
              onClick={() => setEmployeeDropdownOpen(!employeeDropdownOpen)}
              className="w-full border border-stone-300 rounded mt-2 p-2 cursor-pointer flex justify-between items-center"
            >
              <span className="truncate">
                {selectedEmployees.length > 0
                  ? filteredEmployees
                      .filter((e) => selectedEmployees.includes(e._id))
                      .map((e) => e.employeeName)
                      .join(", ")
                  : "Select Employees"}
              </span>
              <span>▼</span>
            </div>

            {employeeDropdownOpen && (
              <div
                ref={employeeDropdownRef}
                className="absolute top-full left-0 border bg-white shadow p-2 rounded mt-1 max-h-60 overflow-y-auto w-full z-10"
              >
                {filteredEmployees.map((emp) => (
                  <label
                    key={emp._id}
                    className="flex items-center gap-2 py-1 px-2 hover:bg-gray-100 rounded cursor-pointer text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={selectedEmployees.includes(emp._id)}
                      onChange={() => {
                        setSelectedEmployees((prev) =>
                          prev.includes(emp._id)
                            ? prev.filter((x) => x !== emp._id)
                            : [...prev, emp._id]
                        );
                      }}
                    />
                    {emp.employeeName}
                  </label>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex text-sm flex-col col-span-4">
          <label>Detail Message</label>
          <textarea
            name="mail"
            rows={7}
            defaultValue={announcement?.mail || ""}
            placeholder="Detailed message..."
            className="w-full border border-stone-300 rounded mt-2 p-2"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div className="flex p-2 justify-between">
        <div>
          <p className="text-xl font-semibold">Announcements</p>
          <p className="text-gray-500">
            Company-wide notifications and updates
          </p>
        </div>

        {/* New Announcement Button */}
        <div>
          <div
            className="h-8 w-48 rounded-lg text-sm flex justify-center items-center gap-2 text-white bg-[#003366] cursor-pointer"
            onClick={() => setAddModalOpen(true)}
          >
            <TfiAnnouncement size={20} />
            <span>New Announcement</span>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      {addModalOpen && (
        <ModelBox
          isOpen={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          title="New Announcement"
        >
          <form onSubmit={handleAddSubmit}>
            {renderForm(null)}
            <div className="flex justify-end mt-4">
              <button
                type="submit"
                className="w-full border text-white bg-[#003366] border-stone-300 rounded-lg mt-2 p-2"
              >
                Submit
              </button>
            </div>
          </form>
        </ModelBox>
      )}

      {/* Edit Modal */}
      {editModalOpen && editAnnouncement && (
        <ModelBox
          isOpen={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          title="Edit Announcement"
        >
          <form onSubmit={handleUpdateSubmit}>
            {renderForm(editAnnouncement)}
            <div className="flex justify-between mt-4 gap-2">
              <button
                type="submit"
                className="w-full border text-white bg-[#003366] border-stone-300 rounded-lg mt-2 p-2"
              >
                Update
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="w-full border text-white bg-red-600 border-stone-300 rounded-lg mt-2 p-2"
              >
                Delete
              </button>
            </div>
          </form>
        </ModelBox>
      )}

      {/* Display Announcements */}
      <div className="mt-4 grid gap-4">
        {announcements.map((ann) => (
          <div
            key={ann._id}
            className="bg-white shadow-sm border border-stone-400 rounded-lg p-3 flex justify-between gap-2 hover:shadow-md transition cursor-pointer"
            onClick={() => {
              setEditAnnouncement(ann);
              setTargetType(ann.targetType);
              if (ann.targetType === "department")
                setSelectedDepartment(ann.targetValue);
              if (ann.targetType === "employee")
                setSelectedEmployees(ann.targetValue || []);
              setEditModalOpen(true);
            }}
          >
            <div className="flex items-center w-[6%]">
              <div className="bg-blue-100 text-blue-700 p-2 rounded-full">
                <TfiAnnouncement size={20} />
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full">
              <div className="flex items-center gap-3">
                <p className="font-medium">{ann.title}</p>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(
                    ann.priority
                  )}`}
                >
                  {ann.priority.toUpperCase()}
                </span>
                <span className="text-xs px-2 py-1 rounded-full bg-gray-200 text-gray-700">
                  {ann.category}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{ann.content}</p>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <div className="flex items-center gap-2">
                  <span>
                    {new Date(ann.createdAt || ann.date).toLocaleDateString()}
                  </span>
                  <span>•</span>
                  <span>{ann.author}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center w-[12%]">
              <button className="text-blue-600 text-sm font-medium hover:underline">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Announcements;
