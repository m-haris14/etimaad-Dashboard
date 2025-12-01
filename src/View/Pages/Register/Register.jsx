import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { FiSave } from "react-icons/fi";
import { RiResetLeftFill } from "react-icons/ri";
import { RxCross1 } from "react-icons/rx";
import { GoOrganization } from "react-icons/go";
import { MdOutlineAttachMoney, MdMiscellaneousServices } from "react-icons/md";
import { GrDocumentText } from "react-icons/gr";

const Register = () => {
  const [showPersonal, setShowPersonal] = useState(false);
  const [showCompany, setShowCompany] = useState(false);
  const [showSalary, setShowSalary] = useState(false);
  const [showMiscellaneous, setShowMiscellaneous] = useState(false);
  const [showDocument, setShowDocument] = useState(false);

  const [gender, setGender] = useState("");
  const [employeeType, setEmployeeType] = useState("");
  const [employeeStatus, setEmployeeStatus] = useState("");
  const [companyCar, setCompanyCar] = useState("");
  const [confirmationStatus, setConfirmationStatus] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [pfStatus, setPfStatus] = useState("");
  const [interestStatus, setInterestStatus] = useState("");

  const [basicPay, setBasicPay] = useState(0);
  const [houseRent, setHouseRent] = useState(0);
  const [utilities, setUtilities] = useState(0);
  const [tax, setTax] = useState(0);
  const [cnic, setCnic] = useState("");
  const [department, setDepartment] = useState([]);
  const [filePreviews, setFilePreviews] = useState({
    employeePicture: null,
    cv: null,
    cnicCopy: null,
    eobiCard: null,
    passportScan: null,
    appointmentLetter: null,
    medicalCertificate: null,
  });

  const grossSalary = basicPay + houseRent + utilities;
  const incomeTax = (grossSalary / 100) * tax;

  const newEmployee = {
    // Employee Details
    employeeId: "",
    employeeName: "",
    fatherName: "",
    gender,
    cnic,
    ntn: "",
    passportNumber: "",
    dateOfBirth: "",
    eobiNumber: "",
    nationality: "",
    email: "",
    password: "",
    contact: "",
    address: "",
    city: "",
    bloodGroup,
    qualification: "",
    institute: "",
    yearOfComplition: "",

    //Company Details
    employeeType,
    employeeStatus,
    designation: "",
    department: "",
    division: "",
    unit: "",
    projectName: "",
    location: "",
    reportTo: "",
    dateOfJoining: "",
    confirmationStatus,
    dateOfConfirmation: "",
    dateOfLeaving: "",
    employementNo: "",

    // Salary Details
    basicPay,
    houseRent,
    utilities,
    grossSalary: grossSalary,
    tax,
    incomeTax: grossSalary * (tax / 100),
    grade: "",
    medicalOPD: 0,
    carAllowance: 0,
    companyCar,
    conveyanceAllowance: 0,
    telephoneAllowance: 0,
    salaryCurrancy: "",

    //Miscellanious

    pfStatus,
    interestStatus,
    dateOfMembership: "",
    contractPeriod: "",
    contractExpiry: "",

    //Documents

    employeePicture: "",
    cv: "",
    cnicCopy: "",
    eobiCard: "",
    passportScan: "",
    appointmentLetter: "",
    medicalCertificate: "",
  };

  const [formData, setFormData] = useState(newEmployee);

  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (!files || files.length === 0) return;

    setFormData((prev) => ({
      ...prev,
      [name]: files[0],
    }));

    // Optional: for image preview only
    if (name === "employeePicture") {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setFilePreviews((prev) => ({ ...prev, [name]: ev.target.result }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFilePreviews((prev) => ({ ...prev, [name]: files[0].name }));
    }
  };

  const handleCNIC = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 13) value = value.slice(0, 13);
    if (value.length > 5 && value.length <= 12) {
      value = value.replace(/^(\d{5})(\d+)/, "$1-$2");
    } else if (value.length > 12) {
      value = value.replace(/^(\d{5})(\d{7})(\d+)/, "$1-$2-$3");
    }
    setCnic(value);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Build formData with files + text fields
      const formDataToSend = new FormData();

      // ✅ Append every key in your formData state
      for (const key in formData) {
        formDataToSend.append(key, formData[key]);
      }

      // ✅ POST with multipart/form-data
      const response = await axios.post(
        "http://localhost:5000/employee",
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Employee saved successfully!");
      console.log(response.data);
    } catch (error) {
      console.error("❌ Error saving employee:", error.response?.data || error);
      alert("Error saving employee");
    }
  };

  useEffect(() => {
    axios
      .get("http://localhost:5000/department")
      .then((res) => {
        setDepartment(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <div>
        <p className="text-xl font-medium">New Employee Registration</p>
        <p className="text-md text-gray-500">
          Register new employees with complete information and documents
        </p>
      </div>
      <div className="w-[99%] border rounded mt-6 border-gray-300 flex flex-col justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className=" w-[99%] flex flex-col items-center"
          encType="multipart/form-data"
        >
          {/* Employee Data */}

          <div className="w-[95%] border rounded-xl mb-6 mt-6 border-gray-300 p-3">
            <div
              className="flex justify-between"
              onClick={() => setShowPersonal(!showPersonal)}
            >
              <div className="flex items-center">
                <div className="h-8 w-8 bg-blue-950 rounded-4xl flex justify-center items-center">
                  <p className="text-stone-100">
                    <CgProfile size={20} />
                  </p>
                </div>
                <div className="ml-3">
                  <p className="text-md">Personal Information</p>
                  <p className="text-sm text-gray-500">
                    Basic personal details and identification
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <p>{showPersonal ? <IoIosArrowUp /> : <IoIosArrowDown />}</p>
              </div>
            </div>
            {showPersonal && (
              <div className="mt-3 p-2 rounded-md">
                <div className="max-w-4xl mx-auto p-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex flex-col">
                      <label htmlFor="employeeId">Employee ID*</label>
                      <input
                        id="employeeId"
                        type="text"
                        name="employeeId"
                        value={formData.employeeId}
                        onChange={handleChange}
                        placeholder="Employee Id"
                        className="inputField"
                        required
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="Employee Name">Employee Name*</label>
                      <input
                        id="employeeName"
                        name="employeeName"
                        type="text"
                        value={formData.employeeName}
                        onChange={handleChange}
                        placeholder="Enter Full Name"
                        className="inputField"
                        required
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="Father Name">Father Name</label>
                      <input
                        id="fatherName"
                        type="text"
                        value={formData.fatherName}
                        onChange={handleChange}
                        name="fatherName"
                        placeholder="Enter Father's Name"
                        className="inputField"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="gender">Gender</label>
                      <select
                        name="gender"
                        id="gender"
                        value={formData.employeeName}
                        onChange={(e) => setGender(e.target.value)}
                        className={`inputField focus:ring-2 ${
                          gender === "" ? "text-gray-400" : "text-gray-800"
                        }`}
                      >
                        <option value="" disabled hidden>
                          Select Gender
                        </option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="cnic">CNIC</label>
                      <input
                        id="cnic"
                        type="text"
                        name="cnic"
                        placeholder="00000-0000000-0"
                        value={cnic}
                        onChange={(e) => {
                          handleCNIC(e);
                          handleChange(e);
                        }}
                        maxLength="15"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="ntn">NTN</label>
                      <input
                        id="ntn"
                        name="ntn"
                        type="text"
                        value={formData.ntn}
                        onChange={handleChange}
                        placeholder="Enter NTN"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="passportNumber">Passport Number</label>
                      <input
                        id="passportNumber"
                        value={formData.passportNumber}
                        onChange={handleChange}
                        type="text"
                        name="passportNumber"
                        placeholder="Enter Passport Number"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="dateOfBirth">Date of Birth</label>
                      <input
                        id="dateOfBirth"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        type="date"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="eobiNumber">EOBI Number</label>
                      <input
                        id="eobiNumber"
                        name="eobiNumber"
                        value={formData.eobiNumber}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter EOBI Number"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="nationality">Nationality</label>
                      <input
                        id="nationality"
                        name="nationality"
                        value={formData.nationality}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter Nationality"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="email">Email</label>
                      <input
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="employee@etimaad.com"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="password">Password</label>
                      <input
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter Employee Password"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="contact">Contact Number</label>
                      <input
                        id="contact"
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        type="number"
                        placeholder="+92 300 0000000"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col col-span-2">
                      <label htmlFor="address">Address</label>
                      <input
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter Complete Address"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="city">City</label>
                      <input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter City"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="bloodGroup">Blood Group</label>
                      <select
                        name="bloodGroup"
                        id="bloodGroup"
                        value={bloodGroup}
                        onChange={(e) => setBloodGroup(e.target.value)}
                        className={`inputField focus:ring-2 ${
                          bloodGroup === "" ? "text-gray-400" : "text-gray-800"
                        }`}
                      >
                        <option value="" disabled hidden>
                          Select Blood Group
                        </option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="qualification">
                        Highest Qualification
                      </label>
                      <input
                        id="qualification"
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        type="text"
                        placeholder="e.g., Bachelor's, Master's"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="discipline">Discipline</label>
                      <input
                        id="discipline"
                        name="discipline"
                        value={formData.discipline}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter Your Field of Study"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="institute">Institute / University</label>
                      <input
                        id="institute"
                        name="institute"
                        value={formData.institute}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter Institute Name"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="yearOfComplition">
                        Year of Completion
                      </label>
                      <input
                        id="yearOfComplition"
                        name="yearOfComplition"
                        value={formData.yearOfComplition}
                        onChange={handleChange}
                        type="number"
                        placeholder="2025"
                        className="inputField focus:ring-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Company Data */}

          <div className="w-[95%] border rounded-xl mb-6 border-gray-300 p-3">
            <div
              className="flex justify-between"
              onClick={() => setShowCompany(!showCompany)}
            >
              <div className="flex items-center">
                <div className="h-8 w-8 bg-blue-950 rounded-4xl flex justify-center items-center">
                  <p className="text-stone-100">
                    <GoOrganization size={20} />
                  </p>
                </div>
                <div className="ml-3">
                  <p className="text-md">Company Information</p>
                  <p className="text-sm text-gray-500">
                    Employment details and Organizational Data
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <p>{showCompany ? <IoIosArrowUp /> : <IoIosArrowDown />}</p>
              </div>
            </div>
            {showCompany && (
              <div className="mt-3 p-2 rounded-md">
                <div className="max-w-4xl mx-auto p-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex flex-col">
                      <label htmlFor="employeeType">Employee Type</label>
                      <select
                        name="employeeType"
                        id="employeeType"
                        value={employeeType}
                        onChange={(e) => setEmployeeType(e.target.value)}
                        className={`inputField focus:ring-2 ${
                          employeeType === ""
                            ? "text-gray-400"
                            : "text-gray-800"
                        }`}
                      >
                        <option value="" disabled hidden>
                          Select Type
                        </option>
                        <option value="Permanent">Permanent</option>
                        <option value="Contract">Contract</option>
                        <option value="Internship">Internship</option>
                        <option value="Temporary">Temporary</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="employeeStatus">Employment Status</label>
                      <select
                        name="employeeStatus"
                        id="employeeStatus"
                        value={employeeStatus}
                        onChange={(e) => setEmployeeStatus(e.target.value)}
                        className={`inputField focus:ring-2 ${
                          employeeStatus === ""
                            ? "text-gray-400"
                            : "text-gray-800"
                        }`}
                      >
                        <option value="" disabled hidden>
                          Select Status
                        </option>
                        <option value="Active">Active</option>
                        <option value="OnLeave">On Leave</option>
                        <option value="Resigned">Resigned</option>
                        <option value="Terminated">Terminated</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="designation">Designation</label>
                      <input
                        id="designation"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        type="text"
                        placeholder="e.g., Software Engineer"
                        className="inputField"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="department">Department</label>
                      <select
                        value={formData.department}
                        id="department"
                        name="department"
                        onChange={handleChange}
                        className="inputField focus:ring-2"
                        required
                      >
                        <option value="">Select Manager (optional)</option>
                        {department.map((d) => (
                          <option key={d._id} value={d._id}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="division">Division</label>
                      <input
                        id="division"
                        name="division"
                        value={formData.division}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter Division"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="unit">Unit</label>
                      <input
                        id="unit"
                        name="unit"
                        value={formData.unit}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter Unit"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="projectName">Project Name</label>
                      <input
                        id="projectName"
                        name="projectName"
                        value={formData.projectName}
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter Project name"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="location">Location</label>
                      <input
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        type="text"
                        placeholder="e.g., Head Office"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="reportTo">Report To</label>
                      <input
                        id="reportTo"
                        name="reportTo"
                        value={formData.reportTo}
                        onChange={handleChange}
                        type="text"
                        placeholder="Manager Name"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="dateOfJoining">Date of Joining</label>
                      <input
                        id="dateOfJoining"
                        name="dateOfJoining"
                        value={formData.dateOfJoining}
                        onChange={handleChange}
                        type="date"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="confirmationStatus">
                        Confirmation Status
                      </label>
                      <select
                        name="confirmationStatus"
                        id="confirmationStatus"
                        value={confirmationStatus}
                        onChange={(e) => setConfirmationStatus(e.target.value)}
                        className={`inputField focus:ring-2 ${
                          confirmationStatus === ""
                            ? "text-gray-400"
                            : "text-gray-800"
                        }`}
                      >
                        <option value="" disabled hidden>
                          Select Status
                        </option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Probation">Probation</option>
                        <option value="Pending">Pending</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="dateOfConfirmation">
                        Date of Confirmation
                      </label>
                      <input
                        id="dateOfConfirmation"
                        name="dateOfConfirmation"
                        value={formData.dateOfConfirmation}
                        onChange={handleChange}
                        type="date"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="dateOfLeaving">Date of Leaving</label>
                      <input
                        id="dateOfLeaving"
                        name="dateOfLeaving"
                        value={formData.dateOfLeaving}
                        onChange={handleChange}
                        type="date"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="employementNo">Employment No</label>
                      <input
                        id="employementNo"
                        name="employementNo"
                        value={formData.employementNo}
                        onChange={handleChange}
                        type="text"
                        placeholder="ETM-XXX"
                        className="inputField focus:ring-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Salary Information */}

          <div className="w-[95%] border rounded-xl mb-6 border-gray-300 p-3">
            <div
              className="flex justify-between"
              onClick={() => setShowSalary(!showSalary)}
            >
              <div className="flex items-center">
                <div className="h-8 w-8 bg-blue-950 rounded-4xl flex justify-center items-center">
                  <p className="text-stone-100">
                    <MdOutlineAttachMoney size={20} />
                  </p>
                </div>
                <div className="ml-3">
                  <p className="text-md">Salary Information</p>
                  <p className="text-sm text-gray-500">
                    Compensation and Allowance Detail
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <p>{showSalary ? <IoIosArrowUp /> : <IoIosArrowDown />}</p>
              </div>
            </div>
            {showSalary && (
              <div className="mt-3 p-2 rounded-md">
                <div className="max-w-4xl mx-auto p-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex flex-col">
                      <label htmlFor="basicPay">Basic Pay</label>
                      <input
                        id="basicPay"
                        name="basicPay"
                        placeholder="0"
                        type="number"
                        onChange={(e) => setBasicPay(Number(e.target.value))}
                        className="inputField"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="houseRent">House Rent</label>
                      <input
                        id="houseRent"
                        name="houseRent"
                        placeholder="0"
                        type="number"
                        onChange={(e) => setHouseRent(Number(e.target.value))}
                        className="inputField"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="utilities">Utilities</label>
                      <input
                        id="utilities"
                        name="utilities"
                        placeholder="0"
                        type="number"
                        onChange={(e) => setUtilities(Number(e.target.value))}
                        className="inputField"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="grossSalary">
                        Gross Salary (Auto Calculated)
                      </label>
                      <input
                        id="grossSalary"
                        name="grossSalary"
                        type="text"
                        value={grossSalary}
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="tax">Tax Rate (%)</label>
                      <input
                        id="tax"
                        name="tax"
                        type="number"
                        maxLength={100}
                        onChange={(e) => setTax(Number(e.target.value))}
                        placeholder="Enter Unit"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="incomeTax">
                        Income Tax (Auto Calculated)
                      </label>
                      <input
                        id="incomeTax"
                        name="incomeTax"
                        type="text"
                        value={incomeTax}
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="grade">Grade</label>
                      <input
                        id="grade"
                        name="grade"
                        value={formData.grade}
                        onChange={handleChange}
                        type="text"
                        placeholder="e.g., Grade-15"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="medicalOPD">Medical OPD</label>
                      <input
                        id="medicalOPD"
                        name="medicalOPD"
                        value={formData.medicalOPD}
                        onChange={handleChange}
                        placeholder="0"
                        type="number"
                        className="inputField"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="carAllowance">Car Allowance</label>
                      <input
                        id="carAllowance"
                        value={formData.carAllowance}
                        onChange={handleChange}
                        placeholder="0"
                        type="number"
                        name="carAllowance"
                        className="inputField"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="conveyanceAllowance">
                        Conveyance Allowance
                      </label>
                      <input
                        id="conveyanceAllowance"
                        name="conveyanceAllowance"
                        value={formData.conveyanceAllowance}
                        onChange={handleChange}
                        placeholder="0"
                        type="number"
                        className="inputField"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="companyCar">Company Car</label>
                      <select
                        name="companyCar"
                        id="companyCar"
                        value={companyCar}
                        onChange={(e) => setCompanyCar(e.target.value)}
                        className={`inputField focus:ring-2 ${
                          companyCar === "" ? "text-gray-400" : "text-gray-800"
                        }`}
                      >
                        <option value="" disabled hidden>
                          Select Option
                        </option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="telephoneAllowance">
                        Telephone Allowance
                      </label>
                      <input
                        id="telephoneAllowance"
                        name="telephoneAllowance"
                        value={formData.telephoneAllowance}
                        onChange={handleChange}
                        placeholder="0"
                        type="number"
                        className="inputField"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="salaryCurrancy">Salary Currancy</label>
                      <select
                        name="salaryCurrancy"
                        value={formData.salaryCurrancy}
                        onChange={handleChange}
                        id="salaryCurrancy"
                        className="inputField focus:ring-2"
                      >
                        <option value="PKR">PKR - Pakistani Rupee</option>
                        <option value="USD">USD - US Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Miscellaneous  */}

          <div className="w-[95%] border rounded-xl mb-6 border-gray-300 p-3">
            <div
              className="flex justify-between"
              onClick={() => setShowMiscellaneous(!showMiscellaneous)}
            >
              <div className="flex items-center">
                <div className="h-8 w-8 bg-blue-950 rounded-4xl flex justify-center items-center">
                  <p className="text-stone-100">
                    <MdMiscellaneousServices size={20} />
                  </p>
                </div>
                <div className="ml-3">
                  <p className="text-md">Miscellaneous Information</p>
                  <p className="text-sm text-gray-500">
                    Additional Employment Detail
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <p>
                  {showMiscellaneous ? <IoIosArrowUp /> : <IoIosArrowDown />}
                </p>
              </div>
            </div>
            {showMiscellaneous && (
              <div className="mt-3 p-2 rounded-md">
                <div className="max-w-4xl mx-auto p-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="flex flex-col">
                      <label htmlFor="pfStatus">PF Status</label>
                      <select
                        name="pfStatus"
                        id="pfStatus"
                        value={pfStatus}
                        onChange={(e) => setPfStatus(e.target.value)}
                        className={`inputField focus:ring-2 ${
                          pfStatus === "" ? "text-gray-400" : "text-gray-800"
                        }`}
                      >
                        <option value="" disabled hidden>
                          Select Status
                        </option>
                        <option value="Active">Active</option>
                        <option value="InActive">InActive</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="interestStatus">Interest Status</label>
                      <select
                        name="interestStatus"
                        id="interestStatus"
                        value={interestStatus}
                        onChange={(e) => setInterestStatus(e.target.value)}
                        className={`inputField focus:ring-2 ${
                          interestStatus === ""
                            ? "text-gray-400"
                            : "text-gray-800"
                        }`}
                      >
                        <option value="" disabled hidden>
                          Select Status
                        </option>
                        <option value="Applicable">Applicable</option>
                        <option value="Non Applicable">Applicable</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="dateOfMembership">
                        Date of Membership
                      </label>
                      <input
                        name="dateOfMembership"
                        value={formData.dateOfMembership}
                        onChange={handleChange}
                        id="dateOfMembership"
                        type="date"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="contractPeriod">Contract Period</label>
                      <input
                        name="contractPeriod"
                        value={formData.contractPeriod}
                        onChange={handleChange}
                        id="contractPeriod"
                        type="text"
                        placeholder="e.g., 2 Years, Permanent"
                        className="inputField focus:ring-2"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="contractExpiry">
                        Contract Expiry Date
                      </label>
                      <input
                        name="contractExpiry"
                        value={formData.contractExpiry}
                        onChange={handleChange}
                        id="contractExpiry"
                        type="date"
                        className="inputField focus:ring-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Document Data */}

          <div className="w-[95%] border rounded-xl mb-6 border-gray-300 p-3">
            <div
              className="flex justify-between"
              onClick={() => setShowDocument(!showDocument)}
            >
              <div className="flex items-center">
                <div className="h-8 w-8 bg-blue-950 rounded-4xl flex justify-center items-center">
                  <p className="text-stone-100">
                    <GrDocumentText size={20} />
                  </p>
                </div>
                <div className="ml-3">
                  <p className="text-md">Document Uploads</p>
                  <p className="text-sm text-gray-500">
                    Upload employee documents and file
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <p>{showDocument ? <IoIosArrowUp /> : <IoIosArrowDown />}</p>
              </div>
            </div>
            {showDocument && (
              <div className="mt-3 p-2 rounded-md">
                <div className="max-w-4xl mx-auto p-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {/* Employee Picture */}
                    <div className="flex flex-col">
                      <label htmlFor="employeePicture">Employee Picture*</label>
                      <input
                        id="employeePicture"
                        name="employeePicture"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="inputField focus:ring-2"
                      />
                      {filePreviews.employeePicture && (
                        <img
                          src={filePreviews.employeePicture}
                          alt="Preview"
                          className="w-20 h-20 object-cover rounded mt-2 border"
                        />
                      )}
                    </div>

                    {/* CV */}
                    <div className="flex flex-col">
                      <label htmlFor="cv">Upload CV (PDF/Word)*</label>
                      <input
                        id="cv"
                        name="cv"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="inputField focus:ring-2"
                      />
                      {filePreviews.cv && (
                        <p className="text-sm mt-1 text-gray-600">
                          {filePreviews.cv}
                        </p>
                      )}
                    </div>

                    {/* CNIC Copy */}
                    <div className="flex flex-col">
                      <label htmlFor="cnicCopy">CNIC Copy</label>
                      <input
                        id="cnicCopy"
                        name="cnicCopy"
                        type="file"
                        onChange={handleFileChange}
                        className="inputField focus:ring-2"
                      />
                      {filePreviews.cnicCopy && (
                        <p className="text-sm mt-1 text-gray-600">
                          {filePreviews.cnicCopy}
                        </p>
                      )}
                    </div>

                    {/* EOBI Card */}
                    <div className="flex flex-col">
                      <label htmlFor="eobiCard">EOBI Card</label>
                      <input
                        id="eobiCard"
                        name="eobiCard"
                        type="file"
                        onChange={handleFileChange}
                        className="inputField focus:ring-2"
                      />
                      {filePreviews.eobiCard && (
                        <p className="text-sm mt-1 text-gray-600">
                          {filePreviews.eobiCard}
                        </p>
                      )}
                    </div>

                    {/* Passport Scan */}
                    <div className="flex flex-col">
                      <label htmlFor="passportScan">Passport Scan</label>
                      <input
                        id="passportScan"
                        name="passportScan"
                        type="file"
                        onChange={handleFileChange}
                        className="inputField focus:ring-2"
                      />
                      {filePreviews.passportScan && (
                        <p className="text-sm mt-1 text-gray-600">
                          {filePreviews.passportScan}
                        </p>
                      )}
                    </div>

                    {/* Appointment Letter */}
                    <div className="flex flex-col">
                      <label htmlFor="appointmentLetter">
                        Appointment Letter
                      </label>
                      <input
                        id="appointmentLetter"
                        name="appointmentLetter"
                        type="file"
                        onChange={handleFileChange}
                        className="inputField focus:ring-2"
                      />
                      {filePreviews.appointmentLetter && (
                        <p className="text-sm mt-1 text-gray-600">
                          {filePreviews.appointmentLetter}
                        </p>
                      )}
                    </div>

                    {/* Medical Certificate */}
                    <div className="flex flex-col">
                      <label htmlFor="medicalCertificate">
                        Medical Certificate (Optional)
                      </label>
                      <input
                        id="medicalCertificate"
                        name="medicalCertificate"
                        type="file"
                        onChange={handleFileChange}
                        className="inputField focus:ring-2"
                      />
                      {filePreviews.medicalCertificate && (
                        <p className="text-sm mt-1 text-gray-600">
                          {filePreviews.medicalCertificate}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex w-full justify-center mb-6">
            <button
              type="submit"
              className="mt-4 bg-[#003366] text-white py-2 px-4 rounded flex gap-2"
            >
              <FiSave size={20} /> <p>Save</p>
            </button>
            <button
              type="reset"
              className="mt-4 ml-3 bg-stone-200 text-black py-2 px-4 rounded flex gap-2"
              onClick={() => setCnic("")}
            >
              <RiResetLeftFill size={20} />
              <p>Reset</p>
            </button>
            <button
              type="button"
              className="mt-4 ml-3 bg-stone-200 text-black py-2 px-4 rounded flex gap-2"
              onClick={() => navigate("/")}
            >
              <RxCross1 size={20} />
              <p>Cancel</p>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
