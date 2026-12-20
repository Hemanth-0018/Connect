import { OAuth2Client } from "google-auth-library";
import User from "../users/user.model.js";

import AppError from "../utils/AppError.js";

import generateToken from "../utils/generateToken.js";

const client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
)

export const googleLogin = async (idToken:string)=>{
    const ticket=await client.verifyIdToken({
        idToken,
        
        audience:process.env.GOOGLE_CLIENT_ID
    })

    const payload = ticket.getPayload();

    if(!payload||!payload.sub||!payload.email){
        throw new AppError("Invalid Google account",401);
    }
    if(!payload.email_verified){
        throw new AppError("Google email is not verified",4001);
    }

    //Find user using Google's unique account identifier
    let user=await User.findOne({
        googleId:payload.sub
    })

    //Create a new account if it doesn't exist

    if(!user){
        //Do not silently link an existing email account
        const exitingUser =await User.findOne({
            email:payload.email.toLowerCase()
        });
        if (exitingUser) {
            throw new AppError(
                "An account with this email already exists. Sign in using your existing method first.",
                409
            );
        }
        user=await User.create({
            name:payload.name||payload.email.split("@")[0],
            email:payload.email.toLowerCase(),
            googleId:payload.sub,
            avatar:payload.picture||"",
            isVerified: true
        })
    }
    
    const accessToken=generateToken({
        userId:user._id.toString()
    });
    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar
        },
        accessToken
    }
}