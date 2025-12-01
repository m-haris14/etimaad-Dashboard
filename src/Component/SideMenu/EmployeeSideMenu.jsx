import SideButton from "../SideButtons/SideButton";
import { MdOutlineDashboard } from "react-icons/md";
import { LuClock9 } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";
import { FiDollarSign } from "react-icons/fi";
import { FaArrowTrendDown } from "react-icons/fa6";
import { TfiAnnouncement } from "react-icons/tfi";
import { useNavigate, useLocation } from "react-router-dom";
import { CgProfile } from "react-icons/cg";

const SideMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: <MdOutlineDashboard size={20} />, path: "/" },
    { text: "Profile", icon: <CgProfile size={20} />, path: "/profile" },
    { text: "Attandence", icon: <LuClock9 size={20} />, path: "/attandence" },
    { text: "Leaves", icon: <CiCalendar size={20} />, path: "/leaves" },
    { text: "PayRoll", icon: <FiDollarSign size={20} />, path: "/payroll" },
    {
      text: "Applications",
      icon: <FaArrowTrendDown size={20} />,
      path: "/applications",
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
