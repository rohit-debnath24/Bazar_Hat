import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config()
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDB from './config/connectDB.js';

const app= express();

app.use(cors({
    credentials : true,
    origin : process.env.FRONTEND_URL

}))
app.use(express.json());
app.use(cookieParser());
app.use(morgan());
app.use(helmet({
    crossOriginResourcePolicy: false
}))

const PORT =8080 || process.env.PORT;

app.get("/",(req,res)=>{
    //server to client
    res.json({
        message: "Server is running" + PORT,
        success: true
    })
})

connectDB().then(()=>{
    app.listen(PORT, () => {
        console.log("Server is running on port" ,PORT);
    });
})

