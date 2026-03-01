import express from "express";

import authRouter from "./Modules/Auth/auth.controller.js";
import { NODE_ENV, SERVER_PORT } from "../Config/config.service.js";
import connectDB from './DB/connection.js';
import { globalErrHandling } from "./Common/Response/response.js";
import userRouter from "./Modules/User/user.controller.js";
import cors from "cors";

async function bootstrap() {
    const app = express();
    const PORT = SERVER_PORT;

    await connectDB();

    app.use(cors());
    app.use(express.json());

    app.use("/auth", authRouter);
    app.use("/users", userRouter);

    app.use((error, req, res, next) => {
        globalErrHandling(error, req, res, next);
    });

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

export default bootstrap;