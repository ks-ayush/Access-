import express from "express";
import Item from "../models/Item.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * /api/items:
 *   get:
 *     summary: Get all items for logged-in user
 *     tags: [Items]
 *     responses:
 *       200:
 *         description: List of items fetched successfully
 */
router.get("/", authMiddleware, async (req, res) => {
  const items = await Item.find({
    userId: req.user.userId,
  });

  res.json(items);
});

/**
 * @swagger
 * /api/items:
 *   post:
 *     summary: Create a new task
 *     tags: [Items]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Task created successfully
 */
router.post("/", authMiddleware, async (req, res) => {
  const item = await Item.create({
    title: req.body.title,
    description: req.body.description,
    userId: req.user.userId,
  });

  res.status(201).json(item);
});

/**
 * @swagger
 * /api/items/{id}:
 *   put:
 *     summary: Update a task
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Task ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task updated successfully
 */
router.put("/:id", authMiddleware, async (req, res) => {
  const item = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(item);
});

/**
 * @swagger
 * /api/items/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Task ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted successfully
 */
router.delete("/:id", authMiddleware, async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);

  res.json({
    message: "Item deleted",
  });
});

export default router;