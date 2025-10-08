import "./styles.css";
import { AiOutlineUser, AiOutlineSetting } from "react-icons/ai";
import { MdDashboard, MdAnalytics } from "react-icons/md";
import { BiLogOut } from "react-icons/bi";
import { FiFileText } from "react-icons/fi";
import { HiMenuAlt2 } from "react-icons/hi";
import { useState } from "react";

const menuItems = [
  {
    id: 1,
    label: "Dashboard",
    icon: MdDashboard,
    href: "#dashboard",
  },
  {
    id: 2,
    label: "Analytics",
    icon: MdAnalytics,
    href: "#analytics",
  },
  {
    id: 3,
    label: "Projects",
    icon: FiFileText,
    href: "#projects",
  },
  {
    id: 4,
    label: "Profile",
    icon: AiOutlineUser,
    href: "#profile",
  },
  {
    id: 5,
    label: "Settings",
    icon: AiOutlineSetting,
    href: "#settings",
  },
];

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState(1);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <aside className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-container">
        {/* Logo + Toggle */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <h2>YourBrand</h2>
          </div>
          <button className="sidebar-toggle" onClick={toggleSidebar}>
            <HiMenuAlt2 size={24} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.id}
                  className={`sidebar-item ${
                    activeItem === item.id ? "active" : ""
                  }`}
                >
                  <a
                    href={item.href}
                    className="sidebar-link"
                    onClick={() => setActiveItem(item.id)}
                  >
                    <Icon className="sidebar-icon" />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Logout */}
        <div className="sidebar-footer">
          <button className="sidebar-logout">
            <BiLogOut className="sidebar-icon" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
