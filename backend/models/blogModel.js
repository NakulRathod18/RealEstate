import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    link: { type: String, required: true, trim: true },
    category: { type: String, default: "Real Estate" },
    published: { type: Boolean, default: true, index: true },
    publishedAt: { type: Date, default: Date.now, index: true },
    author: { type: String, default: "Admin" },
  },
  { timestamps: true }
);

// Text index only on string fields, separate btree indexes for filters
blogSchema.index({ title: "text", excerpt: "text" });
blogSchema.index({ category: 1 });

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;


