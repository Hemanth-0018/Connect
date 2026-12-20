import { Request, Response, NextFunction } from "express";

import jwt from "jsonwebtoken";

import AppError from "../utils/AppError.js";

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
            };
        }
    }
}

export const protect = (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new AppError("Authentication required", 401);
        }

        const token = authHeader.split(" ")[1];

        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is not configured");
        }

        const decoded = jwt.verify(token, secret);

        if (typeof decoded === "string" || !decoded.sub) {
            throw new AppError("Invalid token", 401);
        }

        req.user = {
            id: decoded.sub
        };

        next();

    } catch (error) {

        if (error instanceof AppError) {
            next(error);
            return;
        }

        next(new AppError("Invalid or expired token", 401));
    }
};