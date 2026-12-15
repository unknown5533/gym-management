// src/layouts/shared/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
//shubham change 01
const Sidebar = () => {
  return (
    <aside style={{ width: "220px", background: "#001529", color: "#fff", minHeight: "100vh", paddingTop: "20px" }}>
      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>
            <NavLink to="/admin/dashboard" style={{ color: "#fff", display: "block", padding: "10px 20px", textDecoration: "none" }} activeclassname="active">
              Dashboard
            </NavLink>
          </li>
          {/* Add more links for Admin/GymOwner/Staff/Client */}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
