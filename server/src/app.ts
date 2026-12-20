import express from "express"
import cors from "cors"
import authRoutes from "./auth/auth.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app=express();

//Cors configuration
app.use(cors({
    origin:  process.env.CLIENT_URL||"http://localhost:5173",
    credentials:true
}));

//parse incoming JSON requests

app.use(express.json());


//3. Health check/Welcome route
app.get("/",(req,res)=>{
    res.json({
        success:true,
        message:"Welcome to Connect API"
    });
});

//authentication routes
app.use("/api/auth", authRoutes);

app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
});
// Register after all routes
app.use(errorHandler);

export default app;