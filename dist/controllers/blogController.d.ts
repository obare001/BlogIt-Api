import type { Response } from "express";
import type { AuthRequest } from "../middleware/authMIddleware.js";
export declare const createBlog: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getAllBlogs: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getBlogById: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateBlog: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const trashBlog: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const restoreBlog: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const deleteBlog: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=blogController.d.ts.map