import express from "express";
import * as authservice from "./auth.service.js";
import { badRequestException, notFoundException, successResponse } from "../../Common/Response/response.js";
import joi from "joi";
import { validation } from "../../Middleware/validation.middleware.js";
import { loginSchema, signupSchema } from "./auth.validation.js";

const authRouter = express.Router();

authRouter.post("/", (req, res) => {
    res.send("auth route");
});

authRouter.post("/signup", validation(signupSchema) ,async (req, res) => {
    
    try {
        // const user = await authservice.signup(req.body);
        successResponse({ res, statusCode: 201, data: req.body });
    } catch (error) {
        notFoundException(error.message || "Something went wrong");
    }
});

authRouter.post("/signup/gmail", async (req, res) => {
    try {
        const { status, result } = await authservice.signupWithGmail(req.body.idToken);
        successResponse({ res, statusCode: status, data: result });
    } catch (error) {
        notFoundException(error.message || "Something went wrong");
    }
});


authRouter.post("/login", validation(loginSchema), async (req, res) => {
    try {
        const user = await authservice.login(req.body);
        successResponse({ res, statusCode: 200, data: user });
    } catch (error) {
        notFoundException(error.message || "Something went wrong");
    }
});

export default authRouter;