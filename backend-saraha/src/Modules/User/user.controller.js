import express from "express";
import * as userservice from "./user.services.js";
import { notFoundException, successResponse } from "../../Common/Response/response.js";
import { authentication } from "../../Middleware/authentication.middleware.js";
import { TokenType } from "../../Common/Enums/token.enums.js";
import { authorization } from "../../Middleware/Authorization/authorization.middleware.js";
import { RoleEnum } from "../../Common/Enums/user.enums.js";

const userRouter = express.Router();

userRouter.post("/", (req, res) => {
    res.send("user route");
});

userRouter.get("/get_user", authentication(), authorization([RoleEnum.Admin]), async (req, res) => {
    try {
        successResponse({ res, statusCode: 200, data: req.user });
    }
        catch (error) {
        notFoundException(error.message || "Something went wrong");
    }
});

userRouter.post("/renew_token", authentication(TokenType.REFRESH) , async (req, res) => {
        try {   
        const tokens = await userservice.renewToken(req.user);
        successResponse({ res, statusCode: 200, data: tokens });
    } catch (error) {
        notFoundException(error.message || "Something went wrong");
    }
});


export default userRouter;