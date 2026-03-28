import express from "express";
import User from "../models/user.js";
import Item from "../models/Item.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get all users
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: List of users
 */
router.get(
  "/users",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const users = await User.find().select("-password");
      res.status(200).json(users);
    } catch {
      res.status(500).json({
        message: "Error fetching users",
      });
    }
  }
);

/**
 * @swagger
 * /api/admin/users/{id}:
 *   delete:
 *     summary: Delete a user
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted
 */
router.delete(
  "/users/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      await User.findByIdAndDelete(req.params.id);

      res.status(200).json({
        message: "User deleted successfully",
      });
    } catch {
      res.status(500).json({
        message: "Delete failed",
      });
    }
  }
);

/**
 * @swagger
 * /api/admin/items:
 *   get:
 *     summary: Get all tasks
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: List of tasks
 */
router.get(
  "/items",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const items = await Item.find();
      res.status(200).json(items);
    } catch {
      res.status(500).json({
        message: "Error fetching items",
      });
    }
  }
);

/**
 * @swagger
 * /api/admin/items/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 */
router.delete(
  "/items/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      await Item.findByIdAndDelete(req.params.id);

      res.status(200).json({
        message: "Task deleted successfully",
      });
    } catch {
      res.status(500).json({
        message: "Delete failed",
      });
    }
  }
);

export default router;