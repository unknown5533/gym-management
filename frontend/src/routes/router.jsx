// src/routes/routes.js
import React, { lazy } from "react";
import { Navigate } from "react-router-dom";
import Loadable from "../pages/authentication/loadable";

/* Layouts */
const FullLayout = Loadable(lazy(() => import("../layout/fullLayout")));
const BlankLayout = Loadable(lazy(() => import("../layout/blankLayout")));

/* Auth Pages */
const Register = Loadable(lazy(() => import("../pages/authentication/register")));
const Login = Loadable(lazy(() => import("../pages/authentication/login")));
/*
/* Dashboard Pages */
/*const AdminDashboard = Loadable(lazy(() => import("../views/dashboard/admin/Dashboard")));
const GymOwnerDashboard = Loadable(lazy(() => import("../views/dashboard/gymOwner/Dashboard")));
const StaffDashboard = Loadable(lazy(() => import("../views/dashboard/staff/Dashboard")));
const ClientDashboard = Loadable(lazy(() => import("../views/dashboard/client/Dashboard")));
*/
/* Common Pages */
const LandingPage = Loadable(lazy(() => import("../pages/dashoard/landingPage")));
/*const AboutUs = Loadable(lazy(() => import("../views/landing/AboutUs")));
const Contact = Loadable(lazy(() => import("../views/landing/Contact")));
*/
const Router = [
  // Public Routes
  {
    path: "/",
    element: <BlankLayout />,
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
  //    { path: "/about", element: <AboutUs /> },
   //   { path: "/contact", element: <Contact /> },
      { path: "*", element: <Navigate to="/" /> },
    ],
  },

  // Admin Routes
  {
    path: "/admin",
    element: <FullLayout />,
    children: [
     // { path: "/admin/dashboard", element: <AdminDashboard /> },
      // Add other admin pages here
      { path: "*", element: <Navigate to="/admin/dashboard" /> },
    ],
  },

  // Gym Owner Routes
  {
    path: "/gym-owner",
    element: <FullLayout />,
    children: [
     // { path: "/gym-owner/dashboard", element: <GymOwnerDashboard /> },
      // Add other gym owner pages here
      { path: "*", element: <Navigate to="/gym-owner/dashboard" /> },
    ],
  },

  // Staff Routes
  {
    path: "/staff",
    element: <FullLayout />,
    children: [
    //  { path: "/staff/dashboard", element: <StaffDashboard /> },
      { path: "*", element: <Navigate to="/staff/dashboard" /> },
    ],
  },

  // Client Routes
  {
    path: "/client",
    element: <FullLayout />,
    children: [
     // { path: "/client/dashboard", element: <ClientDashboard /> },
      { path: "*", element: <Navigate to="/client/dashboard" /> },
    ],
  },
];

export default Router;
