import express from "express";
import { login, logout, register, updatePassword } from "../controllers/authController.js";
import { authenticateToken } from "../middleware/authMIddleware.js";
const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.patch("/password", authenticateToken, updatePassword);
export default router;
//# sourceMappingURL=authRoutes.js.map