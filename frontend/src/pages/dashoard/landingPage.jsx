import React from "react";
import { Link } from "react-router-dom";

//shubham chnage 2

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6">
        <h1 className="text-2xl font-bold">GymPro</h1>
        <nav className="space-x-6">
          <Link to="/login" className="hover:underline">
            Login
          </Link>
          <Link
            to="/register"
            className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
          >
            Register
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 mt-20">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          Manage Your Gym
          <br />
          Smarter & Faster 💪
        </h2>
        <p className="max-w-xl text-lg text-indigo-100 mb-8">
          All-in-one gym management platform for admins, gym owners, staff,
          and clients. Track members, staff, payments, and workouts with ease.
        </p>

        <div className="flex gap-4">
          <Link
            to="/register"
            className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-indigo-600 transition"
          >
            Login
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="mt-24 px-8">
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <Feature title="Admin Panel" desc="Complete system control" />
          <Feature title="Gym Owners" desc="Manage branches & revenue" />
          <Feature title="Staff" desc="Attendance & schedules" />
          <Feature title="Clients" desc="Membership & workouts" />
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-24 py-6 text-center text-indigo-200 text-sm">
        © {new Date().getFullYear()} GymPro. All rights reserved.
      </footer>
    </div>
  );
};

const Feature = ({ title, desc }) => (
  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-indigo-100">{desc}</p>
  </div>
);

export default LandingPage;
