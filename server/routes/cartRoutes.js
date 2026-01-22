import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, (req, res) => {
  res.json({ message: "Cart route works", user: req.user });
});

router.post("/add", protect, (req, res) => {
  res.json({ message: "Item added to cart" });
});

export default router;
