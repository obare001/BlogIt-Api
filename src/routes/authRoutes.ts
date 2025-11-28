import express from "express";
import { getAllUsers, login, logout, register, updatePassword } from "../controllers/authController.js";
import { authenticateToken } from "../middleware/authMIddleware.js";

const router = express.Router();

router.post("/register", register);
router.get("/users", getAllUsers)
router.post("/login", login);
router.post("/logout", logout);
router.patch("/password", authenticateToken, updatePassword);

export default router;
