import React, { useContext } from "react";
import { AuthContext } from "../../Layout/AuthContext";
import { CgProfile } from "react-icons/cg";
import {
  AiOutlineIdcard,
  AiOutlineBank,
  AiOutlineUser,
  AiOutlinePhone,
  AiOutlineFilePdf,
} from "react-icons/ai";
import { HiOutlineCalendar } from "react-icons/hi";
import { MdEmail, MdWork } from "react-icons/md";
import { RiMapPinUserLine, RiMoneyDollarCircleLine } from "react-icons/ri";
import { TbBuildingSkyscraper, TbReport } from "react-icons/tb";

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <p className="text-center mt-10 text-gray-500">
        No employee data available
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 p-6">
      {/* ---- HEADER ---- */}
      <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="w-28 h-28 rounded-full overflow-hidden border shadow-sm flex items-center justify-center bg-gray-100">
          {user.employeePicture ? (
            <img
              src={`http://localhost:5000/uploads/${user.employeePicture}`}
              alt={user.employeeName}
              className="w-full h-full object-cover"
            />
          ) : (
            <CgProfile size={60} className="text-gray-500" />
          )}
        </div>

        <div className="text-center md:text-left space-y-2">
          <h1 className="text-3xl font-bold">{user.employeeName}</h1>
          <p className="text-gray-600 text-lg">{user.designation}</p>

          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start text-sm text-gray-500">
            {user.department?.name && (
              <span>Department: {user.department.name}</span>
            )}
            <span>• ID: {user.employeeId}</span>
            <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* PERSONAL INFO */}
      <SectionCard title="Personal Information">
        <DetailItem
          label="Full Name"
          value={user.employeeName}
          icon={<AiOutlineUser />}
        />
        <DetailItem
          label="Father Name"
          value={user.fatherName}
          icon={<AiOutlineUser />}
        />
        <DetailItem
          label="Gender"
          value={user.gender}
          icon={<AiOutlineUser />}
        />
        <DetailItem label="CNIC" value={user.cnic} icon={<AiOutlineIdcard />} />
        <DetailItem label="NTN" value={user.ntn} icon={<TbReport />} />
        <DetailItem
          label="Passport Number"
          value={user.passportNumber}
          icon={<AiOutlineIdcard />}
        />
        <DetailItem
          label="Date of Birth"
          value={user.dateOfBirth}
          icon={<HiOutlineCalendar />}
        />
        <DetailItem
          label="Nationality"
          value={user.nationality}
          icon={<TbBuildingSkyscraper />}
        />
        <DetailItem label="Email" value={user.email} icon={<MdEmail />} />
        <DetailItem
          label="Contact"
          value={user.contact}
          icon={<AiOutlinePhone />}
        />
        <DetailItem
          label="Address"
          value={user.address}
          icon={<RiMapPinUserLine />}
        />
        <DetailItem
          label="Blood Group"
          value={user.bloodGroup}
          icon={<AiOutlineUser />}
        />
      </SectionCard>

      {/* COMPANY INFO */}
      <SectionCard title="Company Information">
        <DetailItem
          label="Employee Type"
          value={user.employeeType}
          icon={<MdWork />}
        />
        <DetailItem
          label="Designation"
          value={user.designation}
          icon={<TbReport />}
        />
        <DetailItem
          label="Division"
          value={user.division}
          icon={<TbBuildingSkyscraper />}
        />
        <DetailItem
          label="Unit"
          value={user.unit}
          icon={<TbBuildingSkyscraper />}
        />
        <DetailItem
          label="Project Name"
          value={user.projectName}
          icon={<TbBuildingSkyscraper />}
        />
        <DetailItem
          label="Reporting To"
          value={user.reportTo}
          icon={<AiOutlineUser />}
        />
        <DetailItem
          label="Date of Joining"
          value={user.dateOfJoining}
          icon={<HiOutlineCalendar />}
        />
        <DetailItem
          label="Confirmation Status"
          value={user.confirmationStatus}
          icon={<TbReport />}
        />
        <DetailItem
          label="Date of Confirmation"
          value={user.dateOfConfirmation}
          icon={<HiOutlineCalendar />}
        />
      </SectionCard>

      {/* SALARY INFO */}
      <SectionCard title="Salary & Finance Information">
        <DetailItem
          label="Basic Pay"
          value={user.basicPay}
          icon={<RiMoneyDollarCircleLine />}
        />
        <DetailItem
          label="Gross Salary"
          value={user.grossSalary}
          icon={<RiMoneyDollarCircleLine />}
        />
        <DetailItem label="Tax" value={user.tax} icon={<TbReport />} />
        <DetailItem label="Grade" value={user.grade} icon={<TbReport />} />
        <DetailItem
          label="Medical Allowance"
          value={user.medicalOPD}
          icon={<TbReport />}
        />
        <DetailItem
          label="Car Allowance"
          value={user.carAllowance}
          icon={<TbReport />}
        />
        <DetailItem
          label="Salary Currency"
          value={user.salaryCurrancy}
          icon={<RiMoneyDollarCircleLine />}
        />
      </SectionCard>

      {/* DOCUMENTS */}
      <SectionCard title="Documents">
        {user.cv && <DocItem label="CV" file={user.cv} />}
        {user.cnicCopy && <DocItem label="CNIC Copy" file={user.cnicCopy} />}
        {user.passportScan && (
          <DocItem label="Passport Scan" file={user.passportScan} />
        )}
        {user.appointmentLetter && (
          <DocItem label="Appointment Letter" file={user.appointmentLetter} />
        )}
      </SectionCard>
    </div>
  );
};

/* ------ COMPONENTS ------ */

const SectionCard = ({ title, children }) => (
  <div className="bg-white rounded-2xl shadow-md p-6">
    <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4">
      {title}
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">{children}</div>
  </div>
);

const DetailItem = ({ label, value, icon }) =>
  value ? (
    <div className="flex items-start gap-4">
      <div className="text-blue-500 text-xl">{icon}</div>
      <div>
        <p className="text-gray-400 text-sm">{label}</p>
        <p className="font-medium text-gray-900">{value}</p>
      </div>
    </div>
  ) : null;

const DocItem = ({ label, file }) => (
  <a
    href={`http://localhost:5000/uploads/${file}`}
    download
    className="flex items-center gap-3 text-blue-600 hover:underline"
  >
    <AiOutlineFilePdf /> {label}
  </a>
);

export default Profile;
