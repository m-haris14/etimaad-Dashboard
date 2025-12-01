import { useContext } from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import { MdOutlineLogout } from "react-icons/md";
import { AuthContext } from "../AuthContext";
const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <div className="navbarWrapper">
      <div className="leftSide">
        <div className="logo">EE</div>
        <div className="compName">
          <p className="upperName">Etimaad Engineering</p>
          <p className="lowerName">HR & Payroll Management System</p>
        </div>
      </div>
      <div className="rightSide">
        <div className="Profile">
          <p className="upperProfile">Welcome, {user?.employeeName}</p>
          <p className="lowerProfile">{user?.designation}</p>
        </div>
        <button className="logout" onClick={handleLogout}>
          <MdOutlineLogout size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
