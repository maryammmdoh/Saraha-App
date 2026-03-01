import { badRequestException } from "../Common/Response/response.js";


export function validation (schema) {
    return (req, res, next) => {
        const validateErrors = [];
    for (const schemakey of Object.keys(schema)) // Loop through each key in the schema object (e.g., body, query, params) and validate the corresponding part of the request (e.g., req.body, req.query, req.params) against the defined Joi schema for that key
        {
        // Abort early is set to false to return all the errors in the validation process instead of returning the first error only , this is useful for the client to know all the errors in the request body and fix them all at once instead of fixing one error and sending the request again to find out that there is another error in the request body
        const validateResult = schema[schemakey].validate(req[schemakey],{ 
            abortEarly: false 
        });
        if (validateResult.error?.details.length > 0) {
        validateErrors.push(validateResult.error);
    }
            
    }
    
    if (validateErrors.length > 0) {
        throw badRequestException("Validation error", validateErrors);
    }
    
    next();
    }
}