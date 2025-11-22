import jwt from 'jsonwebtoken';
import bcrypt from "bcryptjs";
import prisma from "../prisma.js";
const JWT_SECRET = process.env.JWT_SECRET || '@342342ttdagvc rtytedfewvcwxftxcsjaygsx ervtcwf7t6y34t5';
export const register = async (req, res) => {
    try {
        const { firstName, lastName, username, emailAddress, password } = req.body;
        if (!firstName)
            return res.status(400).json({ message: "First Name is required" });
        if (!lastName)
            return res.status(400).json({ message: "Last Name is required" });
        if (!username)
            return res.status(400).json({ message: "Username is required" });
        if (!emailAddress)
            return res.status(400).json({ message: "Email Address is required" });
        if (!password)
            return res.status(400).json({ message: "Password cannot be empty" });
        const existingEmail = await prisma.user.findUnique({ where: { emailAddress } });
        if (existingEmail)
            return res.status(400).json({ message: "Email address already in use" });
        const existingUsername = await prisma.user.findUnique({ where: { username } });
        if (existingUsername)
            return res.status(400).json({ message: "Username already in use" });
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: {
                firstName,
                lastName,
                username,
                emailAddress,
                password: hashedPassword,
            },
        });
        return res.status(201).json({
            message: "Account created successfully",
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                username: user.username,
                emailAddress: user.emailAddress,
                dateJoined: user.dateJoined,
            },
        });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const login = async (req, res) => {
    try {
        const { usernameOrEmail, password } = req.body;
        if (!usernameOrEmail || !password) {
            return res.status(400).json({ message: "Username/email and password are required" });
        }
        const user = await prisma.user.findFirst({
            where: {
                OR: [
                    { username: usernameOrEmail },
                    { emailAddress: usernameOrEmail },
                ],
                isDeleted: false,
            },
        });
        if (!user) {
            return res.status(401).json({ message: "Wrong login credentials" });
        }
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return res.status(401).json({ message: "Wrong login credentials" });
        }
        const token = jwt.sign({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            username: user.username,
            emailAddress: user.emailAddress,
        }, JWT_SECRET, { expiresIn: "1d" });
        res.cookie("authToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 24 * 60 * 60 * 1000,
        });
        return res.json({
            message: "Login successful",
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                username: user.username,
                emailAddress: user.emailAddress,
            },
        });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const logout = (req, res) => {
    res.clearCookie("authToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
    });
    return res.json({ message: "Logout successful" });
};
export const updatePassword = async (req, res) => {
    try {
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const { currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: "Current password and new password are required" });
        }
        const user = await prisma.user.findUnique({ where: { id: req.userId } });
        if (!user)
            return res.status(404).json({ message: "User not found" });
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch)
            return res.status(401).json({ message: "Current password is incorrect" });
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await prisma.user.update({
            where: { id: req.userId },
            data: { password: hashedPassword },
        });
        return res.json({ message: "Password updated successfully" });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
//# sourceMappingURL=authController.js.map