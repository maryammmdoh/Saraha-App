import {connect} from "mongoose";
import { DB_URL } from '../../Config/config.service.js';

async function connectDB() {
    try {
        await connect(DB_URL);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Failed to connect to MongoDB", error);
    }
}

export default connectDB;