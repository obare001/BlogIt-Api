import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  trashBlog,
  restoreBlog,
  deleteBlog,
  getTrashedBlogs
} from "../controllers/blogController.js";
import { authenticateToken } from "../middleware/authMIddleware.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/create", authenticateToken, upload.single("featuredImageUrl"), createBlog);
router.get("/get-all", authenticateToken, getAllBlogs);
router.get("/:blogId", authenticateToken, getBlogById);
router.patch("/update/:blogId", authenticateToken, updateBlog);
router.patch("/trash/:blogId", authenticateToken, trashBlog);
router.get("/trash/get-all", authenticateToken, getTrashedBlogs);
router.patch("/trash/restore/:blogId", authenticateToken, restoreBlog);
router.delete("/delete/:blogId", authenticateToken, deleteBlog);

export default router;
