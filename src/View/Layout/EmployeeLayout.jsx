import EmployeeNavbar from "./Navbar/EmployeeNavbar";
import EmployeeSidebar from "./Sidebars/EmployeeSidebar";
import "./Layout.css";
import EmployeeFooter from "./Footer/EmployeeFooter";
import { Outlet } from "react-router-dom";

const EmployeeLayout = () => {
  return (
    <div className="layout">
      <div className="w-full nav bg-white">
        <EmployeeNavbar />
      </div>
      <div className="main-content">
        <div className="empSideBar">
          <EmployeeSidebar />
        </div>
        <div className="bg-slate-50 emp-page-body">
          <div className="m-6">
            <Outlet />
          </div>
          <div className="self-baseline">
            <EmployeeFooter />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeLayout;
