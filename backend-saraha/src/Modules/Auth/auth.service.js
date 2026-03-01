import UserModel from "./../../DB/Models/User.model.js";
import * as DBRepo from "../../DB/db.repository.js";
import {
  badRequestException,
  conflictException,
  notFoundException,
} from "../../Common/Response/response.js";
import {
  SALT_ROUNDS,
  ENCRYPTION_KEY,
  GOOGLE_CLIENT_ID,
} from "../../../config/config.service.js";
import { compareOperation, hashOperation } from "../../Common/Security/hash.js";
import CryptoJS from "crypto-js";
import {
  generateAccessAndRefreshToken,
} from "../../Common/Security/token.js";

import { OAuth2Client } from "google-auth-library";
import { ProviderEnum } from "../../Common/Enums/user.enums.js";

export async function signup(bodyData) {
  const { password, email } = bodyData;

  // Check if email already exists
  const existingUser = await DBRepo.findOne({
    model: UserModel,
    filters: { email },
  });
  if (existingUser) {
    conflictException("Email already exists");
  }

  const hashedPassword = await hashOperation({
    plainValue: password,
    rounds: SALT_ROUNDS,
  });
  bodyData.password = hashedPassword;

  const phoneEncrypted = CryptoJS.AES.encrypt(
    bodyData.phone,
    ENCRYPTION_KEY,
  ).toString();
  bodyData.phone = phoneEncrypted;

  // Create user
  const user = await DBRepo.create({
    model: UserModel,
    inserteddata: bodyData,
  });

  return user;
}

export async function login(bodyData) {
  const { email, password } = bodyData;
  // Check if email exists
  const existingUser = await DBRepo.findOne({
    model: UserModel,
    filters: { email },
  });
  if (!existingUser) {
    notFoundException("Invalid email or password");
  }

  // Check if password is correct
  const isPasswordValid = await compareOperation({
    plainValue: password,
    hashvalue: existingUser.password,
  });
  if (!isPasswordValid) {
    notFoundException("Invalid email or password");
  }

  // const bytes  = CryptoJS.AES.decrypt(existingUser.phone, ENCRYPTION_KEY);
  // const originalPhone = bytes.toString(CryptoJS.enc.Utf8);
  // existingUser.phone = originalPhone;

  // const access_token = jwt.sign({ sub: existingUser._id },"secretkey",{
  //     // no time stamp
  //     noTimestamp: true, // This option is used to include the "iat" (issued at) claim in the token, which indicates when the token was issued. Setting it to false will exclude this claim from the token. the token will be smaller in size, but you won't have the information about when the token was issued. This can be useful in certain scenarios where you don't need to track the token's issuance time, but it may not be suitable for all use cases, especially if you want to implement token expiration or other time-based features.
  //     // subject:"123", // This option is used to set the "sub" (subject) claim in the token, which is typically used to identify the user or entity that the token represents. In this case, it is set to "123". You can replace this value with the actual user ID or any other identifier that you want to associate with the token. The "sub" claim is a standard claim in JWTs and can be used by the server to identify the user when the token is sent back in subsequent requests.
  //     subject: existingUser._id.toString(), // This option is used to set the "sub" (subject) claim in the token, which is typically used to identify the user or entity that the token represents. In this case, it is set to the string representation of the user's ID. You can replace this value with any other identifier that you want to associate with the token. The "sub" claim is a standard claim in JWTs and can be used by the server to identify the user when the token is sent back in subsequent requests.
  //     //both options subject and sub can not be used together, they are the same thing, you can use either one of them to set the subject claim in the token. If you use both options, the last one will overwrite the previous one. So in this case, the "sub" claim will be set to "123" and the "subject" claim will be ignored.
  //     expiresIn: "1h", // This option is used to set the expiration time of the token. In this case, it is set to "1h", which means the token will expire in 1 hour. You can adjust this value based on your application's requirements. After the token expires, it will no longer be valid and the user will need to log in again to obtain a new token. Setting an appropriate expiration time is important for security reasons, as it limits the window of opportunity for an attacker to use a stolen token.
  //     notBefore: "10s", // This option is used to set the "nbf" (not before) claim in the token, which indicates the time before which the token should not be accepted for processing. In this case, it is set to "10s", which means the token will not be valid until 10 seconds after it is issued. This can be useful to prevent tokens from being used immediately after they are issued, adding an extra layer of security. You can adjust this value based on your application's requirements. If a token is received before the specified "not before" time, it will be rejected by the server.
  //     issuer: "http://localhost:5000", // This option is used to set the "iss" (issuer) claim in the token, which identifies the principal that issued the token. In this case, it is set to "yourappname". You can replace this value with the actual name of your application or any other identifier that you want to associate with the token's issuer. The "iss" claim is a standard claim in JWTs and can be used by the server to verify that the token was issued by a trusted source. When validating the token, the server can check if the "iss" claim matches the expected issuer value to ensure that the token is legitimate.
  //     issuer: `$req.protocol://${req.get("host")}`, // This option is used to set the "iss" (issuer) claim in the token, which identifies the principal that issued the token. In this case, it is set to a dynamic value that combines the request protocol and host, resulting in a URL like "http://localhost:3000". You can adjust this value based on your application's requirements. The "iss" claim is a standard claim in JWTs and can be used by the server to verify that the token was issued by a trusted source. When validating the token, the server can check if the "iss" claim matches the expected issuer value to ensure that the token is legitimate.
  //     audience: ["orders_server", "mail_server"] // This option is used to set the "aud" (audience) claim in the token, which identifies the recipients that the token is intended for. In this case, it is set to an array of strings ["orders_server", "mail_server"]. You can replace these values with the actual identifiers of the services or resources that are allowed to accept the token. The "aud" claim is a standard claim in JWTs and can be used by the server to verify that the token is being used by an intended recipient. When validating the token, the server can check if the "aud" claim contains its own identifier to ensure that it is authorized to accept the token.

  // });

  // const { accessSignatureKey, refreshSignatureKey } = getSignatureKeyByRole(
  //   existingUser.role,
  // );

  // const access_token = generateToken({
  //   signatureKey: accessSignatureKey,
  //   options: {
  //     audience: [existingUser.role, TokenType.ACCESS],
  //     expiresIn: 60 * 15,
  //     subject: existingUser._id.toString(),
  //   },
  // });

  // // refresh token is used to get a new access token when the current access token expires.
  // // It is typically long-lived and can be stored securely on the client side. When the access token expires, the client can send the refresh token to the server to request a new access token without requiring the user to log in again.
  // // This allows for a better user experience while maintaining security. The refresh token should be kept secure and should not be exposed to unauthorized parties, as it can be used to obtain new access tokens.

  // const refresh_token = generateToken({
  //   signatureKey: refreshSignatureKey,
  //   options: {
  //     audience: [existingUser.role, TokenType.REFRESH],
  //     expiresIn: "1y",
  //     subject: existingUser._id.toString(),
  //   },
  // });

  return generateAccessAndRefreshToken(existingUser);
}

async function verifyGoogleToken(idToken) {
  const client = new OAuth2Client();
  const ticket = await client.verifyIdToken({
    idToken: idToken,
    audience: GOOGLE_CLIENT_ID, 
  });
  const payload = ticket.getPayload();

  return payload;
}

export async function loginWithGoogle(idToken) {
  const payloadGoogleToken = await verifyGoogleToken(idToken);
  if (!payloadGoogleToken.email_verified) {
    return badRequestException("Email not verified by Google");
  }

  const user = await DBRepo.findOne({
    model: UserModel,
    filters: { email: payloadGoogleToken.email, provider: ProviderEnum.Google },
  });

  if (!user) {
    return signupWithGmail(idToken);
  }

  const { access_token, refresh_token } = generateAccessAndRefreshToken(user);
  return { access_token, refresh_token };
}

export async function signupWithGmail(idToken) {
  // const { idToken } = bodyData;
  const payloadGoogleToken = await verifyGoogleToken(idToken);
  if (!payloadGoogleToken.email_verified) {
    return badRequestException("Email not verified by Google");
  }

  const user = await DBRepo.findOne({
    model: UserModel,
    filters: { email: payloadGoogleToken.email },
  });

  if (user) {
    if (user.provider !== ProviderEnum.System) {
      return badRequestException("Email already exists , sign in with your Email and password");
    }
    return { status: 200, result: await loginWithGoogle(idToken) };
  }

  const newUser = await DBRepo.create({
    model: UserModel,
    inserteddata: {
      email: payloadGoogleToken.email,
      userName: payloadGoogleToken.name,
      profileImage: payloadGoogleToken.picture,
      provider: ProviderEnum.Google,
      confirmEmail: true,
    },
  });
  
  // const { access_token, refresh_token } = generateAccessAndRefreshToken(newUser);

  return { status: 201, result: generateAccessAndRefreshToken(newUser) };
}


