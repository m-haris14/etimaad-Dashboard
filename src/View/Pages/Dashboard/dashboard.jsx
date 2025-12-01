import { useState, useEffect } from "react";
import DashBox from "../../../Component/DashBoardComp/DashBox";
import axios from "axios";
import { CgProfile } from "react-icons/cg";
import { IoPersonAddOutline, IoSettingsOutline } from "react-icons/io5";
import { LuClock9, LuCalculator } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";
import { FiDollarSign } from "react-icons/fi";
import { RiFileList3Line } from "react-icons/ri";
import { TfiAnnouncement } from "react-icons/tfi";
import { FaProjectDiagram } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa6";
import {
  IoMdCheckmarkCircleOutline,
  IoIosInformationCircleOutline,
} from "react-icons/io";
import { BsPerson } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import DataBox from "../../../Component/DashBoardComp/DataBox";
import AddDepartmentModal from "../../../Component/DashBoardComp/AddDepartmentModal";
import AddProjectModal from "../../../Component/DashBoardComp/AddProjectModel";
const Dashboard = () => {
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchDepartments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/department");
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleDepartmentAdded = (newDept) => {
    setDepartments((prev) => [...prev, newDept]);
  };
  const navigate = useNavigate();
  return (
    <div className="flex">
      <div>
        <div>
          <p className="text-xl font-medium text-blue-900">
            Etimaad Engineering HR & Payroll System
          </p>
          <p className="text-md text-gray-500">
            Dashboard Overview - Quick access to all HR & Payroll functions
          </p>
        </div>
        <div className="mt-9 grid grid-cols-5 gap-2">
          <DashBox
            text="Employee Biodata"
            icons={<CgProfile size={15} />}
            onclick={() => navigate("/biodata")}
          />
          <DashBox
            text="New Employee Registration"
            icons={<IoPersonAddOutline size={15} />}
            onclick={() => navigate("/register")}
          />
          <DashBox
            text="Attandence"
            icons={<LuClock9 size={18} />}
            onclick={() => navigate("/attandence")}
          />
          <DashBox
            text="Leaves"
            icons={<CiCalendar size={18} />}
            onclick={() => navigate("/leaves")}
          />
          <DashBox
            text="PayRoll"
            icons={<FiDollarSign size={18} />}
            onclick={() => navigate("/payroll")}
          />
          <DashBox
            text="Salary Calculation"
            icons={<LuCalculator size={18} />}
            onclick={() => navigate("/salaryCalculation")}
          />
          <DashBox
            text="Reports"
            icons={<RiFileList3Line size={18} />}
            onclick={() => navigate("/reports")}
          />
          <DashBox
            text="Announcements"
            icons={<TfiAnnouncement size={18} />}
            onclick={() => navigate("/announcements")}
          />
          <DashBox
            text="Settings"
            icons={<IoSettingsOutline size={18} />}
            onclick={() => navigate("/settings")}
          />
          <DashBox
            text="Add Department"
            icons={<FaBuilding size={18} />}
            onclick={() => setShowModal(true)}
          />
          {showModal && (
            <AddDepartmentModal
              onClose={() => setShowModal(false)}
              onDepartmentAdded={handleDepartmentAdded}
            />
          )}
          <DashBox
            text="Add Project"
            icons={<FaProjectDiagram size={18} />}
            onclick={() => setIsModalOpen(true)}
          />
          {/* Modal Component */}
          <AddProjectModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        </div>
        <div className="mt-9 grid grid-cols-4">
          <DataBox
            text="Total Employees"
            icons={<BsPerson size={30} strokeWidth={0.5} />}
            textColor="rgb(21, 93, 252)"
            color="rgba(21, 93, 252, 0.05)"
            bdColor="rgba(21, 93, 252, 0.08)"
            number={7}
          />
          <DataBox
            text="Present Today"
            icons={<IoMdCheckmarkCircleOutline size={30} strokeWidth={0.5} />}
            textColor="rgb(5, 223, 114)"
            color="rgba(5, 223, 114, 0.05)"
            bdColor="rgba(5, 223, 114, 0.08)"
            number={9}
          />
          <DataBox
            text="On Leave"
            icons={<CiCalendar size={30} strokeWidth={0.5} />}
            textColor="rgb(245, 74, 0)"
            color="rgba(245, 74, 0, 0.05)"
            bdColor="rgba(245, 74, 0, 0.08)"
            number={1}
          />
          <DataBox
            text="Pending Tasks"
            icons={
              <IoIosInformationCircleOutline size={30} strokeWidth={0.5} />
            }
            textColor="rgb(152, 16, 250)"
            color="rgba(152, 16, 250, 0.05)"
            bdColor="rgba(152, 16, 250, 0.08)"
            number={8}
          />
        </div>
      </div>
      <div className="bg-slate-100 ml-10 w-60 h-92 pt-2 rounded-lg flex justify-center">
        <p>Recent Actions</p>
      </div>
    </div>
  );
};

export default Dashboard;
