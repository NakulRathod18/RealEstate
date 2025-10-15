import express from "express";
import { protect } from "../middleware/authmiddleware.js";
import {
  createBlog,
  updateBlog,
  deleteBlog,
  getBlogs,
  getBlogById,
} from "../controller/blogController.js";

const router = express.Router();

// Public
router.get("/", getBlogs);
router.get("/:id", getBlogById);

// Admin (reuse protect; assume admin check could be added later if roles are needed)
router.post("/", protect, createBlog);
router.put("/:id", protect, updateBlog);
router.delete("/:id", protect, deleteBlog);

export default router;


