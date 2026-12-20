import jwt from "jsonwebtoken";
//creating token interface
interface TokenPayload{
    userId:string;
}
const generateToken=({userId}:TokenPayload):string=>{
    const secret = process.env.JWT_SECRET;
    if(!secret){
        throw new Error("JWT_SECRET is not configured");

    }
    return jwt.sign(
        {sub:userId},
        secret,
        {expiresIn:"15m"}
    )

};
export default generateToken;