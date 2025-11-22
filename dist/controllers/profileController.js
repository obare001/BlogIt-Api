import prisma from "../prisma.js";
export const getProfile = async (req, res) => {
    try {
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: {
                firstName: true,
                lastName: true,
                username: true,
                emailAddress: true,
            },
        });
        if (!user)
            return res.status(404).json({ message: "User not found" });
        return res.json({ user });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const updateProfile = async (req, res) => {
    try {
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const { firstName, lastName, username, emailAddress } = req.body;
        if (username) {
            const existingUsername = await prisma.user.findFirst({
                where: { username, NOT: { id: req.userId } },
            });
            if (existingUsername) {
                return res.status(400).json({ message: "The username you have provided is already associated with another account" });
            }
        }
        if (emailAddress) {
            const existingEmail = await prisma.user.findFirst({
                where: { emailAddress, NOT: { id: req.userId } },
            });
            if (existingEmail) {
                return res.status(400).json({ message: "The email you have provided is already associated with another account" });
            }
        }
        const updatedUser = await prisma.user.update({
            where: { id: req.userId },
            data: {
                firstName: firstName ?? undefined,
                lastName: lastName ?? undefined,
                username: username ?? undefined,
                emailAddress: emailAddress ?? undefined,
            },
            select: {
                firstName: true,
                lastName: true,
                username: true,
                emailAddress: true,
            },
        });
        return res.json({ message: "Profile updated successfully", user: updatedUser });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const getUserBlogs = async (req, res) => {
    try {
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const blogs = await prisma.blog.findMany({
            where: { authorId: req.userId, isDeleted: false },
            select: {
                title: true,
                synopsis: true,
                featuredImageUrl: true,
                createdAt: true,
            },
            orderBy: { createdAt: "desc" },
        });
        return res.json({ blogs });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const getUserTrash = async (req, res) => {
    try {
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const blogs = await prisma.blog.findMany({
            where: { authorId: req.userId, isDeleted: true },
            select: {
                title: true,
                synopsis: true,
                featuredImageUrl: true,
                createdAt: true,
            },
            orderBy: { createdAt: "desc" },
        });
        return res.json({ blogs });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
//# sourceMappingURL=profileController.js.map