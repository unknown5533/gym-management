// controllers/authController.js
import BaseUser from "../models/baseUser.js";

// Register user
export const register = async (req, res) => {
  const { name, email, password, role } = req.body;
  console.log("Registering user with role:", role);

  // Check if email already exists
  const existingUser = await BaseUser.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "Email already registered" });
  }

  const user = await BaseUser.create({ name, email, password, role });
  const token = user.getSignedJwtToken();

  res.status(201).json({
    success: true,
    token,
    role: user.role,
  });
};

// Login user
export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await BaseUser.findOne({ email }).select("+password");

  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = user.getSignedJwtToken();

  res.json({
    success: true,
    token,
    role: user.role,
  });
};
