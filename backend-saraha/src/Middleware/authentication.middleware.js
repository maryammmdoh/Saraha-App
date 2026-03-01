import { TokenType } from "../Common/Enums/token.enums.js";
import { decodeToken, getSignatureKeyByRole, verifyToken } from "../Common/Security/token.js";
import { unauthorizedException } from '../Common/Response/response.js';
import * as DBRepo from "../DB/db.repository.js";
import UserModel from '../DB/Models/User.model.js';

export function authentication (tokenTypeParam = TokenType.ACCESS) {
    return async (req, res, next) => {
        const  {authorization} = req.headers;
        const [bearer, token] = authorization.split(" ");
        if (bearer !== "Bearer") {
            return unauthorizedException("Invalid token format, Bearer token required");
        }
        
        const decodedToken = decodeToken(token);
        const [userRole, tokenType] = decodedToken.aud; // Assuming the audience claim is an array with [userRole, tokenType]
        
        if (tokenType !== tokenTypeParam) {
            return unauthorizedException(`Invalid token type, ${tokenTypeParam.toLowerCase()} token required`);
        }
        
        const { accessSignatureKey, refreshSignatureKey } = getSignatureKeyByRole(userRole);
        const signatureKey = tokenTypeParam === TokenType.ACCESS ? accessSignatureKey : refreshSignatureKey;
        const verified = verifyToken({ token, signatureKey });
        
        const user = await DBRepo.findByid({ model: UserModel, id: verified.sub });
        if (!user) {
            return unauthorizedException("Account not found , create an account");
        }
        req.user = user;
        next(); 
    }
}

