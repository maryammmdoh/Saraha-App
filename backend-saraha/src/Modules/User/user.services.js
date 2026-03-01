import { TokenType } from "../../Common/Enums/token.enums.js";
import {
  generateToken,
  getSignatureKeyByRole,
} from "../../Common/Security/token.js";

export async function renewToken(UserData) {
    const {accessSignatureKey} = getSignatureKeyByRole(UserData.user.role);
  // Generate new access token
  const newAccessToken = generateToken({
    signatureKey: accessSignatureKey,
    options: {
      audience: [UserData.user.role, TokenType.ACCESS],
      expiresIn: 60 * 15,
      subject: UserData.user.id.toString(),
    },
  });
  return { accessToken: newAccessToken };
}
