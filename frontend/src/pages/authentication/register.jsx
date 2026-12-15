// src/pages/Register.js
import React, { useState } from "react";
import axios from "axios";
import FrontendApi from "../../common/index";
//sprint chnage 01
const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "client", // default role
  });

  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(FrontendApi.register.url, formData);
      setMessage("✅ Registration successful! " + (res.data.message || ""));
      setFormData({ name: "", email: "", password: "", role: "client" }); // Clear form
    } catch (error) {
      setMessage(
        "❌ Error: " + (error.response?.data?.message || error.message)
      );
    }
  };

  return (
    <div
      style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}
    >
      <h2>Register</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password (min 6 chars)"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
        >
          <option value="admin">Admin</option>
          <option value="gymOwner">Gym Owner</option>
          <option value="staff">Staff</option>
          <option value="client">Client</option>
        </select>
        <button type="submit">Register</button>
      </form>
      {message && <p style={{ marginTop: "20px" }}>{message}</p>}
    </div>
  );
};

export default Register;
