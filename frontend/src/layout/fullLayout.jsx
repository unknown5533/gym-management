// src/layouts/full/FullLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../shared/Header"; // You need to create this
import Sidebar from "../shared/Sidebar"; // You need to create this

const FullLayout = () => {
  return (
    <div className="app-layout" style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar /> {/* Navigation links */}
      <div className="main-content" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Header /> {/* Top header */}
        <main style={{ flex: 1, padding: "20px", backgroundColor: "#f0f2f5" }}>
          <Outlet /> {/* Renders dashboard pages */}
        </main>
      </div>
    </div>
  );
};

export default FullLayout;
