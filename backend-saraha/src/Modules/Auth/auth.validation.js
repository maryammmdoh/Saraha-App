import joi from 'joi';

export const loginSchema = {
    body : joi.object({}).keys({
        userName: joi.string().alphanum().case("upper").messages({
            "string.alphanum": "userName must contain only letters and numbers"
        }),
        email: joi.string().email().trim(),
        gender: joi.string().valid("male", "female").insensitive(),
        password: joi.string().min(8).max(30).required(),
        // confirmPassword must match password and is required , reference to the password field is used to ensure that the confirmPassword field has the same value as the password field 
        confirmPassword: joi.string().valid(joi.ref("password")).required(), 
        confirmEmail: joi.boolean().sensitive().truthy('y', 'yes',1).falsy('n', 'no',0),
    })
    .xor("userName", "email").messages({
        "object.missing": "Either userName or email is required, but not both"
    })
    .required() // at least one of the fields must be present and both of them cannot be present at the same time
}
export const signupSchema = {
    query: joi.object({}).keys({
        ln: joi.string().valid("en", "ar").default("en").required(),
    }),
    body: joi.object({}).keys({
        userName: joi.string().alphanum().case("upper").required().messages({
            "string.alphanum": "userName must contain only letters and numbers",
            "any.required": "userName is required"
        }),
        email: joi.string().email().trim().required(),
        password: joi.string().min(8).max(30).required(),
        confirmPassword: joi.string().valid(joi.ref("password")).required(),
        phone : joi.string(),
        DOB: joi.date(),
        gender: joi.string().valid("male", "female").insensitive(),
    }).required()
};