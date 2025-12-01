import SideButton from "../SideButtons/SideButton";
import { MdOutlineDashboard } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { IoPersonAddOutline, IoSettingsOutline } from "react-icons/io5";
import { LuClock9, LuCalculator } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";
import { FiDollarSign, FiMinusCircle } from "react-icons/fi";
import { FaArrowTrendDown } from "react-icons/fa6";
import { RiFileList3Line } from "react-icons/ri";
import { TfiAnnouncement } from "react-icons/tfi";
import { useNavigate, useLocation } from "react-router-dom";

const SideMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: <MdOutlineDashboard size={20} />, path: "/" },
    {
      text: "Employee Biodata",
      icon: <CgProfile size={20} />,
      path: "/biodata",
    },
    {
      text: "New Employee Registration",
      icon: <IoPersonAddOutline size={20} />,
      path: "/register",
    },
    { text: "Attandence", icon: <LuClock9 size={20} />, path: "/attandence" },
    { text: "Leaves", icon: <CiCalendar size={20} />, path: "/leaves" },
    { text: "PayRoll", icon: <FiDollarSign size={20} />, path: "/payroll" },
    { text: "Reports", icon: <RiFileList3Line size={20} />, path: "/reports" },
    {
      text: "Announcements",
      icon: <TfiAnnouncement size={20} />,
      path: "/announcements",
    },
    {
      text: "Settings",
      icon: <IoSettingsOutline size={20} />,
      path: "/settings",
    },
  ];

  return (
    <div className="p-3">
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
