import { Request, Response, NextFunction } from "express";

import AppError from "../utils/AppError.js";

export const errorHandler = (
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) => {

    if (error instanceof AppError) {

        res.status(error.statusCode).json({
            success: false,
            message: error.message
        });

        return;
    }

    if (error instanceof Error && error.name === "ZodError") {

        res.status(400).json({
            success: false,
            message: "Invalid request data"
        });

        return;
    }

    console.error(error);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};