import React, { useState, useEffect } from "react";
import axios from "axios";
import { CgProfile } from "react-icons/cg";
import { RiFileList3Line } from "react-icons/ri";
import { FaDollarSign } from "react-icons/fa";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { FaGraduationCap } from "react-icons/fa";
import { GoArrowSwitch } from "react-icons/go";

const EmployeeData = ({ employeeId }) => {
  const [section, setSection] = useState("Personal");
  const [formData, setFormData] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [files, setFiles] = useState({}); // for document uploads

  useEffect(() => {
    axios
      .get("http://localhost:5000/department")
      .then((res) => setDepartments(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Fetch employee data
  useEffect(() => {
    if (employeeId) {
      axios
        .get(`http://localhost:5000/employee/${employeeId}`)
        .then((res) => {
          const dept = departments.find(
            (d) => d._id === res.data.department?._id
          );
          setFormData({ ...res.data, department: dept || res.data.department });
        })
        .catch((err) => console.error("Error fetching employee:", err));
    }
  }, [employeeId, departments]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "department") {
      setFormData({ ...formData, department: { _id: value } });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();

    // Append regular fields
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== undefined && formData[key] !== null) {
        if (typeof formData[key] === "object" && formData[key]._id) {
          formDataToSend.append(key, formData[key]._id);
        } else {
          formDataToSend.append(key, formData[key]);
        }
      }
    });

    // Append files
    Object.keys(files).forEach((key) => {
      if (files[key]) formDataToSend.append(key, files[key]);
    });

    axios
      .put(`http://localhost:5000/employee/${employeeId}`, formDataToSend)
      .then(() => alert("Employee updated successfully!"))
      .catch((err) => console.error("Update error:", err));
  };

  if (!formData)
    return (
      <div className="p-6 text-gray-500 text-center">
        Loading employee data...
      </div>
    );

  const sections = [
    { tab: "Personal", icon: <CgProfile /> },
    { tab: "Company", icon: <RiFileList3Line /> },
    { tab: "Salary", icon: <FaDollarSign /> },
    { tab: "Misc.", icon: <IoIosInformationCircleOutline /> },
    { tab: "Qualification", icon: <FaGraduationCap /> },
    { tab: "Transfer", icon: <GoArrowSwitch /> },
    { tab: "Documents", icon: <RiFileList3Line /> }, // new tab
  ];

  return (
    <div className="w-full mx-auto p-4">
      <p className="font-semibold mb-4">
        Update Employee: {formData.employeeName}
      </p>

      {/* Navbar */}
      <div className="flex justify-between mb-6 bg-gray-100 p-2 rounded-lg">
        {sections.map((sec) => (
          <button
            key={sec.tab}
            className={`px-3 py-2 rounded-md flex items-center text-xs ${
              section === sec.tab
                ? "bg-[#003366] text-white"
                : "bg-white text-gray-600"
            }`}
            onClick={() => setSection(sec.tab)}
          >
            {sec.icon}
            <span>{sec.tab.charAt(0).toUpperCase() + sec.tab.slice(1)}</span>
          </button>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
        {section === "Personal" && (
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="flex flex-col gap-2">
              <label>Employee ID</label>
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Name</label>
              <input
                type="text"
                name="employeeName"
                value={formData.employeeName || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Father Name</label>
              <input
                type="text"
                name="fatherName"
                value={formData.fatherName || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Gender</label>
              <input
                type="text"
                name="gender"
                value={formData.gender || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>CNIC</label>
              <input
                type="text"
                name="cnic"
                value={formData.cnic || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>NTN</label>
              <input
                type="text"
                name="ntn"
                value={formData.ntn || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Passport Number</label>
              <input
                type="text"
                name="passportNumber"
                value={formData.passportNumber || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>EOBI Number</label>
              <input
                type="text"
                name="eobiNumber"
                value={formData.eobiNumber || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Nationality</label>
              <input
                type="text"
                name="nationality"
                value={formData.nationality || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Email</label>
              <input
                type="text"
                name="email"
                value={formData.email || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Password</label>
              <input
                type="text"
                name="password"
                value={formData.password || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Contact No.</label>
              <input
                type="text"
                name="contact"
                value={formData.contact || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2 col-span-2">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={formData.address || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>City</label>
              <input
                type="text"
                name="city"
                value={formData.city || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Blood Group</label>
              <input
                type="text"
                name="bloodGroup"
                value={formData.bloodGroup || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Qualification</label>
              <input
                type="text"
                name="qualification"
                value={formData.qualification || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
          </div>
        )}

        {section === "Company" && (
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="flex flex-col gap-2">
              <label>Employee Type</label>
              <input
                type="text"
                name="employeeType"
                value={formData.employeeType || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Employee Status</label>
              <input
                type="text"
                name="employeeStatus"
                value={formData.employeeStatus || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Designation</label>
              <input
                type="text"
                name="designation"
                value={formData.designation || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label>Department</label>
              <select
                name="department"
                value={formData.department?._id || ""}
                onChange={(e) => {
                  const selectedDept = departments.find(
                    (d) => d._id === e.target.value
                  );
                  setFormData({ ...formData, department: selectedDept });
                }}
                className="w-full border border-gray-300 rounded-lg p-2"
              >
                <option value="" disabled>
                  Select Document
                </option>
                {departments.map((dept) => (
                  <option key={dept._id} value={dept._id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label>Division</label>
              <input
                type="text"
                name="division"
                value={formData.division || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Unit</label>
              <input
                type="text"
                name="unit"
                value={formData.unit || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Project</label>
              <input
                type="text"
                name="projectName"
                value={formData.projectName || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Report To</label>
              <input
                type="text"
                name="reportTo"
                value={formData.reportTo || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Date of Joining</label>
              <input
                type="text"
                name="dateOfJoining"
                value={formData.dateOfJoining || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Date of Leaving</label>
              <input
                type="date"
                name="dateOfLeaving"
                value={formData.dateOfLeaving || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Confirm Status</label>
              <input
                type="text"
                name="confirmationStatus"
                value={formData.confirmationStatus || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Date of Confirmation</label>
              <input
                type="text"
                name="dateOfConfirmation"
                value={formData.dateOfConfirmation || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Employement No</label>
              <input
                type="text"
                name="employementNo"
                value={formData.employementNo || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
          </div>
        )}

        {section === "Salary" && (
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="flex flex-col gap-2">
              <label>Basic Pay</label>
              <input
                type="number"
                name="basicPay"
                value={formData.basicPay || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>House Rent</label>
              <input
                type="number"
                name="houseRent"
                value={formData.houseRent || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Utilities</label>
              <input
                type="number"
                name="utilities"
                value={formData.utilities || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Gross Salary (Auto Calculation)</label>
              <input
                type="number"
                name="grossSalary"
                value={formData.grossSalary || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Tax Rate (%)</label>
              <input
                type="number"
                name="tax"
                value={formData.tax || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Income Tax (Auto Calculated)</label>
              <input
                type="number"
                name="incomeTax"
                value={formData.incomeTax || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Grade</label>
              <input
                type="text"
                name="grade"
                value={formData.grade || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Medical OPD</label>
              <input
                type="number"
                name="medicalOPD"
                value={formData.medicalOPD || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Car Allowance</label>
              <input
                type="number"
                name="carAllowance"
                value={formData.carAllowance || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Conveyance Allowance</label>
              <input
                type="number"
                name="conveyanceAllowance"
                value={formData.conveyanceAllowance || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Company Car</label>
              <input
                type="text"
                name="companyCar"
                value={formData.companyCar || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Telephone Allowance</label>
              <input
                type="number"
                name="telephoneAllowance"
                value={formData.telephoneAllowance || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Salary Currancy</label>
              <input
                type="text"
                name="salaryCurrancy"
                value={formData.salaryCurrancy || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
          </div>
        )}

        {section === "Misc." && (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex flex-col gap-2">
              <label>PF Status</label>
              <input
                type="text"
                name="pfStatus"
                value={formData.pfStatus || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Interest Status</label>
              <input
                type="text"
                name="interestStatus"
                value={formData.interestStatus || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Date of Membership</label>
              <input
                type="text"
                name="dateOfMembership"
                value={formData.dateOfMembership || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Contract Period</label>
              <input
                type="text"
                name="contractPeriod"
                value={formData.contractPeriod || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Expiry Date</label>
              <input
                type="text"
                name="contractExpiry"
                value={formData.contractExpiry || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Employment No</label>
              <input
                type="text"
                name="employementNo"
                value={formData.employementNo || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
          </div>
        )}

        {section === "Qualification" && (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex flex-col gap-2 col-span-2">
              <label>Employee Name</label>
              <input
                type="text"
                name="employeeName"
                value={formData.employeeName || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Qualification</label>
              <input
                type="text"
                name="qualification"
                value={formData.qualification || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Discipline</label>
              <input
                type="text"
                name="discipline"
                value={formData.discipline || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Institute</label>
              <input
                type="text"
                name="institute"
                value={formData.institute || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Passing Year</label>
              <input
                type="text"
                name="yearOfComplition"
                value={formData.yearOfComplition || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2 col-span-2">
              <label>Last Qualification</label>
              <input
                type="text"
                name="qualification"
                value={formData.qualification || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
          </div>
        )}

        {section === "Transfer" && (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex flex-col gap-2">
              <label>Period</label>
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Employee ID</label>
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Transfer From</label>
              <input
                type="date"
                name="employeeId"
                value={formData.employeeId || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Transfer To</label>
              <input
                type="date"
                name="employeeId"
                value={formData.employeeId || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label>Transfer Date</label>
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2"
              />
            </div>
          </div>
        )}

        {/* Documents Section */}
        {section === "Documents" && (
          <div className="grid grid-cols-2 gap-3 text-xs">
            {[
              "employeePicture",
              "cv",
              "cnicCopy",
              "eobiCard",
              "passportScan",
              "appointmentLetter",
              "medicalCertificate",
            ].map((doc) => (
              <div key={doc} className="flex flex-col gap-2">
                <label>{doc.replace(/([A-Z])/g, " $1")}</label>
                <input
                  type="file"
                  name={doc}
                  onChange={handleFileChange}
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
              </div>
            ))}
          </div>
        )}

        {/* Submit */}

        <button
          type="submit"
          className="bg-[#003366] text-white rounded-md mt-4 p-2"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EmployeeData;
