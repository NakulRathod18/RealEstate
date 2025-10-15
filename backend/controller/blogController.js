import Blog from "../models/blogModel.js";
import { createNotification } from './notificationController.js';

export const createBlog = async (req, res) => {
  try {
    const { title, excerpt, image, link, category, published, publishedAt, author } = req.body;
    if (!title || !excerpt || !image || !link) {
      return res.status(400).json({ success: false, message: "title, excerpt, image, and link are required" });
    }

    const blog = await Blog.create({
      title,
      excerpt,
      image,
      link,
      category,
      published: published !== undefined ? published : true,
      publishedAt: publishedAt || new Date(),
      author: author || (req.user?.name || "Admin"),
    });

    // Notify users about new blog
    await createNotification({
      audience: 'user',
      type: 'blog',
      title: 'New blog published',
      message: title,
      link,
    });

    return res.status(201).json({ success: true, blog });
  } catch (error) {
    console.error("Error creating blog:", error);
    return res.status(500).json({ success: false, message: error.message || "Error creating blog" });
  }
};

export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, excerpt, image, link, category, published, publishedAt, author } = req.body;
    const update = { title, excerpt, image, link, category, published, publishedAt, author };
    const blog = await Blog.findByIdAndUpdate(id, update, { new: true });
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    return res.json({ success: true, blog });
  } catch (error) {
    console.error("Error updating blog:", error);
    return res.status(500).json({ success: false, message: error.message || "Error updating blog" });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    return res.json({ success: true, message: "Deleted" });
  } catch (error) {
    console.error("Error deleting blog:", error);
    return res.status(500).json({ success: false, message: error.message || "Error deleting blog" });
  }
};

export const getBlogs = async (req, res) => {
  try {
    const { q, category, published } = req.query;
    const filter = {};
    if (published !== undefined) filter.published = published === "true";
    if (category && category !== "All") filter.category = category;
    if (q) filter.$text = { $search: q };

    const blogs = await Blog.find(filter).sort({ publishedAt: -1 });
    return res.json({ success: true, blogs });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return res.status(500).json({ success: false, message: error.message || "Error fetching blogs" });
  }
};

export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    return res.json({ success: true, blog });
  } catch (error) {
    console.error("Error fetching blog:", error);
    return res.status(500).json({ success: false, message: error.message || "Error fetching blog" });
  }
};


