import SideButton from "../SideButtons/SideButton";
import { MdOutlineDashboard } from "react-icons/md";
import { FiDollarSign, FiMinusCircle } from "react-icons/fi";
import { FaArrowTrendDown } from "react-icons/fa6";
import { useNavigate, useLocation } from "react-router-dom";
import { LuCalculator } from "react-icons/lu";
import { TfiAnnouncement } from "react-icons/tfi";
import { CgProfile } from "react-icons/cg";

const SideMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: <MdOutlineDashboard size={20} />, path: "/" },
    { text: "Profile", icon: <CgProfile size={20} />, path: "/profile" },
    { text: "PayRoll", icon: <FiDollarSign size={20} />, path: "/payroll" },
    {
      text: "Salary Calculation",
      icon: <LuCalculator size={20} />,
      path: "/salaryCalculation",
    },
    {
      text: "Salary Deduction",
      icon: <FiMinusCircle size={20} />,
      path: "/salaryDeduction",
    },
    {
      text: "Advance Adjustments",
      icon: <FaArrowTrendDown size={20} />,
      path: "/advanceAdjustments",
    },
    {
      text: "Notices",
      icon: <TfiAnnouncement size={20} />,
      path: "/notices",
    },
  ];

  return (
    <div className="p-3 overflow-hidden">
      {menuItems.map((item) => (
        <SideButton
          key={item.text}
          text={item.text}
          icons={item.icon}
          active={location.pathname === item.path}
          onClick={() => navigate(item.path)}
        />
      ))}
    </div>
  );
};

export default SideMenu;
