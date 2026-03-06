import express from "express";
import * as authservice from "./auth.service.js";
import { badRequestException, notFoundException, successResponse } from "../../Common/Response/response.js";
import joi from "joi";
import { validation } from "../../Middleware/validation.middleware.js";
import { loginSchema, signupSchema } from "./auth.validation.js";
import upload from "../../Common/Multer/multer.config.js";

const authRouter = express.Router();

authRouter.post("/", (req, res) => {
    res.send("auth route");
});


authRouter.post("/signup", upload.single("profilePicture"), async (req, res) => {
    // validation must be added after the multer middleware to validate the request body after the file is uploaded and the request body is parsed by multer and assigned to req.body and the file is assigned to req.file and if we add the validation middleware before the multer middleware it will not work because the request body will not be parsed and assigned to req.body and the file will not be assigned to req.file and the validation middleware will not be able to validate the request body and it will throw an error because it will try to access properties of undefined (req.body) in the validation process
    // also in postman we can send the request body as form-data and add a key with the name of the field that we want to validate (e.g., userName, email, password, etc.) and add the value of that key as the value of the field in the form-data and also we can add a key with the name of the file field (e.g., profilePicture) and add the file as the value of that key in the form-data and this way we can send both the request body and the file in the same request and it will be parsed by multer and assigned to req.body and req.file respectively and then we can validate the request body using the validation middleware after multer middleware
    try {
        // console.log(req.file);
        
        // const user = await authservice.signup(req.vbody); // vbody is the validated and sanitized value of req.body that is assigned in the validation middleware after validating it against the defined Joi schema for the body key in the signupSchema object and it can be used in the controller with the correct types and formats instead of using req.body which may contain invalid data that can cause errors in the controller or in the service layer when trying to use it without validating it first
        successResponse({ res, statusCode: 201, data: "result" });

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