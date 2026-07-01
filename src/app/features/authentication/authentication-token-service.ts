import JWT from "jsonwebtoken";
import type {
  EmailVerificationPayload,
  UserTokenPayload,
} from "../../shared/types/authentication-types";

function getRequiredEnvironmentVariable(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} environment variable is required`);
  }

  return value;
}

const ACCESS_TOKEN_SECRET = getRequiredEnvironmentVariable(
  "ACCESS_TOKEN_SECRET",
);

const REFRESH_TOKEN_SECRET = getRequiredEnvironmentVariable(
  "REFRESH_TOKEN_SECRET",
);

const EMAIL_VERIFICATION_TOKEN_SECRET = getRequiredEnvironmentVariable(
  "EMAIL_VERIFICATION_TOKEN_SECRET",
);

export function createUserToken(payload: UserTokenPayload) {
  const token = JWT.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
  return token;
}

export function createRefreshToken(payload: UserTokenPayload) {
  const refreshToken = JWT.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: "24h",
  });
  return refreshToken;
}

export function createEmailVerificationToken(
  payload: EmailVerificationPayload,
) {
  return JWT.sign(payload, EMAIL_VERIFICATION_TOKEN_SECRET, {
    expiresIn: "1d",
  });
}

export function verifyEmailVerificationToken(token: string) {
  try {
    return JWT.verify(
      token,
      EMAIL_VERIFICATION_TOKEN_SECRET,
    ) as EmailVerificationPayload;
  } catch (error) {
    return null;
  }
}

export function verifyUserToken(token: string) {
  try {
    const payload = JWT.verify(token, ACCESS_TOKEN_SECRET) as UserTokenPayload;
    return payload;
  } catch (error) {
    return null;
  }
}

export function verifyRefreshToken(token: string) {
  try {
    const payload = JWT.verify(
      token,
      REFRESH_TOKEN_SECRET,
    ) as UserTokenPayload;
    return payload;
  } catch (error) {
    return null;
  }
}
