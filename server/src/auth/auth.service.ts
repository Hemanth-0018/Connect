import bcrypt from "bcryptjs";
import User from "../users/user.model.js";
import AppError from "../utils/AppError.js";
import generateToken from "../utils/generateToken.js";
import { normalize } from "node:path";
import { userInfo } from "node:os";

interface RegisterData{
    name:string;
    email:string;
    password:string;
}
interface LoginData{
    email:string;
    password:string;
}

export const registerUser=async(data:RegisterData)=>{
    const{name,email,password}=data;
    const normalizedEmail=email.toLowerCase().trim();


    //check whether user already exists

    const existingUser=await User.findOne({
        email:normalizedEmail
    })

    if(existingUser){
        throw new AppError("Email already registered", 409);
    }

    //Hash password
    
    const passwordHash=await bcrypt.hash(password,12)

    //create user
    
    const user =await User.create({
        name,
        email:normalizedEmail,
        passwordHash,
        isVerified:false
    });

    //Gemerate JWT
    const accessToken=generateToken({
        userId:user._id.toString()
    });
    return{
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            avatar:user.avatar
        },
        accessToken
    };

};

export const loginUser=async(data: LoginData)=>{
    const {email,password}=data;
    const normalizedEmail=email.toLowerCase().trim();

    //Find user and explicitly retrieve passwordHash
    const user=await User.findOne({
        email:normalizedEmail
    }).select("+passwordHash");

    if(!user||!user.passwordHash){
        throw new AppError("Invalid email or password",401);
    }

    //compare password
    const isPasswordValid =await bcrypt.compare(password,user.passwordHash);

    if(!isPasswordValid){
        throw new AppError("Invalid email or Password",401);
    }

    //Generate JWT
    const accwssToken=generateToken({
        userId:user._id.toString()
    })

    return {
        user:{
            id:user.id,
            name:user.name,
            email:user.email,
            avatar:user.avatar
        },
        accwssToken
    }
}