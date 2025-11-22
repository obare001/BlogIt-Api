import express from "express";
import { getProfile, updateProfile, getUserBlogs, getUserTrash, } from "../controllers/profileController.js";
import { authenticateToken } from "../middleware/authMIddleware.js";
const router = express.Router();
router.get("/", authenticateToken, getProfile);
router.patch("/", authenticateToken, updateProfile);
router.get("/blogs", authenticateToken, getUserBlogs);
router.get("/trash", authenticateToken, getUserTrash);
export default router;
//# sourceMappingURL=profileRoutes.js.map