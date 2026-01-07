// src/layouts/blank/BlankLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";

const BlankLayout = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", backgroundColor: "#f5f5f5" }}>
      <Outlet /> {/* Renders child pages like LandingPage, Login, Register */}
    </div>
  );
};

export default BlankLayout;
