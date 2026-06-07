import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import "../styles/layouts.css"

const DashboardLayout = () => {
  return (
    <div className="layout">
      <Sidebar />

      <div className="right-section">
        <Header />

        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;