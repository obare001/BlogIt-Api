import prisma from "../prisma.js";
export const createBlog = async (req, res) => {
    try {
        const { title, synopsis, featuredImageUrl, content } = req.body;
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        if (!title)
            return res.status(400).json({ message: "Title is required" });
        if (!synopsis)
            return res.status(400).json({ message: "Synopsis is required" });
        if (!content)
            return res.status(400).json({ message: "Content is required" });
        const newBlog = await prisma.blog.create({
            data: {
                title,
                synopsis,
                featuredImageUrl,
                content,
                authorId: req.userId,
            },
        });
        return res.status(201).json({ message: "Blog created successfully", blog: newBlog });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await prisma.blog.findMany({
            where: { isDeleted: false },
            select: {
                id: true,
                title: true,
                synopsis: true,
                featuredImageUrl: true,
                createdAt: true,
                author: {
                    select: {
                        firstName: true,
                        lastName: true,
                    },
                },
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
export const getBlogById = async (req, res) => {
    try {
        const { blogId } = req.params;
        if (!blogId)
            return res.status(400).json({ message: "Blog ID is required" });
        const blog = await prisma.blog.findFirst({
            where: { id: blogId, isDeleted: false },
            select: {
                id: true,
                title: true,
                synopsis: true,
                featuredImageUrl: true,
                content: true,
                createdAt: true,
                lastUpdated: true,
                author: {
                    select: {
                        firstName: true,
                        lastName: true,
                    },
                },
            },
        });
        if (!blog)
            return res.status(404).json({ message: "Blog not found" });
        return res.json({ blog });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const updateBlog = async (req, res) => {
    try {
        const { blogId } = req.params;
        if (!blogId)
            return res.status(400).json({ message: "Blog ID is required" });
        const { title, synopsis, featuredImageUrl, content } = req.body;
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const blog = await prisma.blog.findUnique({ where: { id: blogId } });
        if (!blog)
            return res.status(404).json({ message: "Blog not found" });
        if (blog.authorId !== req.userId)
            return res.status(403).json({ message: "Forbidden" });
        const updatedBlog = await prisma.blog.update({
            where: { id: blogId },
            data: {
                title: title ?? blog.title,
                synopsis: synopsis ?? blog.synopsis,
                featuredImageUrl: featuredImageUrl ?? blog.featuredImageUrl,
                content: content ?? blog.content,
            },
        });
        return res.json({ message: "Blog updated successfully", blog: updatedBlog });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const trashBlog = async (req, res) => {
    try {
        const { blogId } = req.params;
        if (!blogId)
            return res.status(400).json({ message: "Blog ID is required" });
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const blog = await prisma.blog.findUnique({ where: { id: blogId } });
        if (!blog)
            return res.status(404).json({ message: "Blog not found" });
        if (blog.authorId !== req.userId)
            return res.status(403).json({ message: "Forbidden" });
        await prisma.blog.update({
            where: { id: blogId },
            data: { isDeleted: true },
        });
        return res.json({ message: "Blog moved to trash" });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const restoreBlog = async (req, res) => {
    try {
        const { blogId } = req.params;
        if (!blogId)
            return res.status(400).json({ message: "Blog ID is required" });
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const blog = await prisma.blog.findUnique({ where: { id: blogId } });
        if (!blog)
            return res.status(404).json({ message: "Blog not found" });
        if (blog.authorId !== req.userId)
            return res.status(403).json({ message: "Forbidden" });
        await prisma.blog.update({
            where: { id: blogId },
            data: { isDeleted: false },
        });
        return res.json({ message: "Blog restored successfully" });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
export const deleteBlog = async (req, res) => {
    try {
        const { blogId } = req.params;
        if (!blogId)
            return res.status(400).json({ message: "Blog ID is required" });
        if (!req.userId)
            return res.status(401).json({ message: "Unauthorized" });
        const blog = await prisma.blog.findUnique({ where: { id: blogId } });
        if (!blog)
            return res.status(404).json({ message: "Blog not found" });
        if (blog.authorId !== req.userId)
            return res.status(403).json({ message: "Forbidden" });
        await prisma.blog.delete({ where: { id: blogId } });
        return res.json({ message: "Blog deleted permanently" });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};
//# sourceMappingURL=blogController.js.map