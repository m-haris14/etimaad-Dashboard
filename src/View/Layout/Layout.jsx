import Navbar from "./Navbar/Navbar";
import Sidebar from "./Sidebars/Sidebar";
import "./Layout.css";
import Footer from "./Footer/Footer";
import { Outlet } from "react-router-dom"; // <- Important

const Layout = () => {
  return (
    <div className="layout">
      <div className="w-full nav bg-white">
        <Navbar />
      </div>
      <div className="main-content">
        <div className="sideBar">
          <Sidebar />
        </div>
        <div className="page-body">
          {/* React Router will render child pages here */}
          <div className="m-8">
            <Outlet />
          </div>
          <div className="self-baseline">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
