import mongoose,{Schema,Document} from "mongoose";

export interface IUser extends Document{
    name: string;
    email: string;
    passwordHash?:string;
    googleId?:string;
    avatar?:string;
    bio?: string;
    isVerified: boolean;
    lastSeen?:DataTransfer;
}

const userSchema = new Schema<IUser>(
    {
        name:{
            type: String,
            required:true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        passwordHash: {
            type: String,
            select: false
        },

        googleId: {
            type: String,
            unique: true,
            sparse: true
        },

        avatar: {
            type: String,
            default: ""
        },

        bio: {
            type: String,
            default: ""
        },

        isVerified: {
            type: Boolean,
            default: false
        },

        lastSeen: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
)

const User = mongoose.model<IUser>("User",userSchema);

export default User;