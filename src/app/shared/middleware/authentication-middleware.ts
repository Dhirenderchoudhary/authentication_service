import type { Request, Response, NextFunction } from "express";
import ApiError from "../http/api-error";
import { verifyUserToken } from "../../features/authentication/authentication-token-service";
import type {
  AuthenticatedRequest,
  UserTokenPayload,
} from "../types/authentication-types";
import ApiResponse from "../http/api-response";

export const authenticate = () => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const header = req.headers["authorization"];
      if (!header) return next();

      if (!header?.startsWith("Bearer")) {
        throw ApiError.badRequest(
          "Authorization header must start with Bearer",
        );
      }

      const token = header.split(" ")[1];
      if (!token)
        throw ApiError.badRequest(
          "Authorization header must start with Bearer followed by the token",
        );

      const user = verifyUserToken(token);
      req.user = user as UserTokenPayload;

      next();
    } catch (error) {
      ApiResponse.error(
        res,
        ApiError.unauthorized("Session expired or invalid token"),
      );
    }
  };
};

export const restrictToAuthenticatedUser = () => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user)
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    next();
  };
};
