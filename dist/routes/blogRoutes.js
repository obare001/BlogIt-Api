import express from "express";
import { createBlog, getAllBlogs, getBlogById, updateBlog, trashBlog, restoreBlog, deleteBlog, } from "../controllers/blogController.js";
import { authenticateToken } from "../middleware/authMIddleware.js";
const router = express.Router();
router.post("/", authenticateToken, createBlog);
router.get("/", authenticateToken, getAllBlogs);
router.get("/:blogId", authenticateToken, getBlogById);
router.patch("/:blogId", authenticateToken, updateBlog);
router.patch("/trash/:blogId", authenticateToken, trashBlog);
router.patch("/restore/:blogId", authenticateToken, restoreBlog);
router.delete("/:blogId", authenticateToken, deleteBlog);
export default router;
//# sourceMappingURL=blogRoutes.js.map