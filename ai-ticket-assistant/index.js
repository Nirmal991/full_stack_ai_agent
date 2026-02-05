import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import dotenv from "dotenv";
dotenv.config();

const port = process.env.PORT || 3000
const app = express();

app.use(cors())
app.use(express.json())


mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MOngoDB connected");
        app.listen(port, () => {
            console.log(`Server started at PORT: ${port}`);
        })
        
    })
    .catch((err) => console.error("MongoDb error: ", err)
    )