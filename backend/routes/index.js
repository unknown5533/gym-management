// routes/index.js
import express from "express";
import { protect, authorize } from "../middlewares/auth.js";
import { register, login } from "../controllers/authController.js";

const router = express.Router();

// Auth routes
router.post("/register", register);
router.post("/login", login);

// Example protected route
router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({ message: "Admin route accessed" });
});

// Export as default for ESM
export default router;
