import joi from 'joi';
import { commonValidation } from '../../Middleware/validation.middleware.js';

export const loginSchema = {
    body : joi.object({}).keys({
        email: commonValidation.email.required(),
        password: commonValidation.password.required(),
    })
    .required()
};

export const signupSchema = {
    query: joi.object({}).keys({
        ln: joi.string().valid("en", "ar").default("en").required(),
    }),
    body: joi.object({}).keys({
        userName: commonValidation.userName.required(),
        email: commonValidation.email.required(),
        password: commonValidation.password.required(),
        confirmPassword: joi.string().valid(joi.ref('password')).required(),
        phone: commonValidation.phone,
        DOB: commonValidation.DOB,
        gender: commonValidation.gender,
    }).required()
};