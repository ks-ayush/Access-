import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/user", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "User dashboard access granted",
    user: req.user,
  });
});

router.get("/admin", authMiddleware, adminMiddleware, (req, res) => {
  res.status(200).json({
    message: "Admin dashboard access granted",
    user: req.user,
  });
});

export default router;