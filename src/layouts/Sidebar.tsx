import {LayoutDashboard,FileText,BarChart3} from "lucide-react";

import { NavLink } from "react-router-dom";

import logo from "../assets/preproute-logo.jpg";
import "../styles/sidebar.css"

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img
          src={logo}
          alt="PrepRoute"
        />
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? "menu-item active"
              : "menu-item"
          }
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/tests/create"
          className={({ isActive }) =>
            isActive
              ? "menu-item active"
              : "menu-item"
          }
        >
          <FileText size={18} />
          <span>Test Creation</span>
        </NavLink>

        <NavLink
          to="/tracking"
          className={({ isActive }) =>
            isActive
              ? "menu-item active"
              : "menu-item"
          }
        >
          <BarChart3 size={18} />
          <span>Test Tracking</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;