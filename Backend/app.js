import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'
import { errorMiddleware } from "./error/error.js";
import { dbconnection } from "./database/dbconnection.js";
import resorvationRouter from './routes/reservationRoute.js';



const app = express();
dotenv.config({path:"./config/config.env"});

app.use(cors({
    origin:[process.env.FRONTEND_URL],
    methods:["POST","GET","DELETE","PUT"],
    credentials:true,
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/reservation',resorvationRouter);


app.use(errorMiddleware);

dbconnection();

export default app;