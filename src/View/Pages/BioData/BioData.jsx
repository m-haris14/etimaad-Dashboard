import { useState, useEffect } from "react";
import { RiFileList3Line } from "react-icons/ri";
import axios from "axios";
import { FaRegEye } from "react-icons/fa6";
import EmployeeData from "../../../Component/Biodata/EmployeeData";

const BioData = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/employee")
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error("Error fetching employees:", error);
      });
  }, []);

  const selectedEmployee = employees.find(
    (emp) => emp._id.toString() === selectedId
  );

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

      {/* Employee Table */}
      <div className="mb-8 w-full flex justify-center">
        {!selectedEmployee ? (
          <div className="flex mt-7 w-[95%] p-7 flex-col items-center justify-center text-gray-500 border border-t-4 border-lime-800 rounded-2xl">
            <RiFileList3Line size={88} />
            <p className="text-lg mt-3">Select an Employee ID to load data</p>
            <p className="text-sm mt-1">
              Enter a valid Employee ID from the dropdown to view employee info
            </p>
          </div>
        ) : (
          <div className="w-full flex p-7 gap-4">
            <div className="w-[35%] border border-t-4 gap-3 border-lime-800 rounded-2xl">
              <div className="flex flex-col justify-center items-center text-xs gap-2 pt-3">
                <div className="bg-green-600 h-20 w-20 rounded-full flex justify-center items-center overflow-hidden">
                  <img
                    src={`http://localhost:5000/uploads/${selectedEmployee.employeePicture}`}
                    alt={selectedEmployee.employeeName}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>{selectedEmployee.employeeName}</div>
                <div>{selectedEmployee.designation}</div>
                <div>{selectedEmployee.employeeId}</div>
              </div>
              <div className="flex flex-col justify-center items-center pt-3">
                <table className="w-full">
                  <tbody className="flex flex-col items-center gap-2 text-xs p-3 w-full">
                    <tr className="w-full flex justify-between">
                      <td className="">Department:</td>
                      <td>{selectedEmployee.department?.name}</td>
                    </tr>
                    <tr className="w-full flex justify-between">
                      <td>Status:</td>
                      <td className="text-green-500">
                        {selectedEmployee.employeeStatus}
                      </td>
                    </tr>
                    <tr className="w-full flex justify-between">
                      <td>Joined:</td>
                      <td>{selectedEmployee.dateOfJoining}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-3 text-sm">
                Related Documents
                {[
                  "cv",
                  "cnicCopy",
                  "appointmentLetter",
                  "eobiCard",
                  "medicalCertificate",
                ].map((doc) => (
                  <div
                    key={doc}
                    className="flex justify-between mt-2 gap-3 items-center text-sm p-3 border border-stone-300 bg-stone-50 rounded-lg"
                  >
                    <div>
                      <RiFileList3Line />
                    </div>
                    <div className="w-full capitalize text-xs">
                      {doc.replace(/([A-Z])/g, " $1")} {/* Makes it readable */}
                    </div>
                    <div>
                      {selectedEmployee[doc] ? (
                        <a
                          href={`http://localhost:5000/uploads/${selectedEmployee[doc]}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaRegEye />
                        </a>
                      ) : (
                        "-"
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full border border-t-4 gap-3 border-lime-800 rounded-2xl">
              <EmployeeData employeeId={selectedEmployee._id} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BioData;
