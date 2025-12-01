import EmployeeNavbar from "./Navbar/EmployeeNavbar";
import "./Layout.css";
import EmployeeFooter from "./Footer/EmployeeFooter";
import { Outlet } from "react-router-dom";
import PayrollSidebar from "./Sidebars/PayrollSidebar";

const PayrollLayout = () => {
  return (
    <div className="layout">
      <div className="w-full nav bg-white">
        <EmployeeNavbar />
      </div>
      <div className="main-content">
        <div className="sideBar">
          <PayrollSidebar />
        </div>
        <div className="bg-slate-50 page-body">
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

export default PayrollLayout;
