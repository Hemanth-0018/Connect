import { Request,Response,NextFunction } from "express";
import {
    registerUser,
    loginUser
} from "./auth.service.js"

import { googleLogin } from "./googl.service.js";

import {
    registerSchema,
    loginSchema
} from "./auth.validation.js"
import { success } from "zod";


export const register=async(
    req:Request,
    res:Response,
    next:NextFunction
)=>{
    try{
        const validatedData=registerSchema.parse(req.body);

        const result=await registerUser(validatedData);

        res.status(201).json({
            success:true,
            message:"Registration successful",
            data:result
        });


    }catch(error){
        next(error);
    }
};

export const login=async(
    req:Request,
    res:Response,
    next:NextFunction
)=>{
    try{
        const validatiedData=loginSchema.parse(req.body);

        const result=await loginUser(validatiedData);

        res.status(200).json({
            success:true,
            message:"Login successful",
            data:result
        });
    }
    catch(error){
        next(error);
    }
}


export const googleAuth = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    try {

        const { idToken } = req.body;

        if (typeof idToken !== "string" || !idToken) {
            res.status(400).json({
                success: false,
                message: "Google ID token is required"
            });

            return;
        }

        const result = await googleLogin(idToken);

        res.status(200).json({
            success: true,
            message: "Google authentication successful",
            data: result
        });

    } catch (error) {
        next(error);
    }
};
