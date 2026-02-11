import express from "express";
import {
  addBlog,
  getAllBlog,
  getBlogById,
  deleteBlogById,
  togglePublished,
  addComment,
  getBlogsComment,
  generateContent,
} from "../controllers/blogController.js";
import upload from "../middleware/multer.js";
import auth from "../middleware/auth.js";

const blogRouter = express.Router();

blogRouter.post("/add", auth, upload.single("image"), addBlog);
blogRouter.get("/all", getAllBlog);
blogRouter.get("/:blogId", getBlogById);
blogRouter.post("/delete", auth, deleteBlogById);
blogRouter.post("/toggle-publish", auth, togglePublished);

blogRouter.post("/add-comment", addComment);
blogRouter.post("/comments", getBlogsComment);

blogRouter.post("/generate",auth,  generateContent);

export default blogRouter;
