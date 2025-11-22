import type { Response } from "express";
import type { AuthRequest } from "../middleware/authMIddleware.js";
export declare const getProfile: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const updateProfile: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getUserBlogs: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getUserTrash: (req: AuthRequest, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=profileController.d.ts.map