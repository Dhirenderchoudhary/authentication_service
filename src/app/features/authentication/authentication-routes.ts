import { Router } from "express";
import validate from "../../shared/middleware/validation-middleware";
import {
  emailVerificationPayloadModel,
  signInPayloadModel,
  signUpPayloadModel,
} from "./authentication-schemas";
import AuthController from "./authentication-controller";
import { restrictToAuthenticatedUser } from "../../shared/middleware/authentication-middleware";

const authenticationRouter = Router();

authenticationRouter.post(
  "/sign-up",
  validate(signUpPayloadModel),
  AuthController.handleSignup,
);

authenticationRouter.post(
  "/sign-in",
  validate(signInPayloadModel),
  AuthController.handleSignin,
);

authenticationRouter.get(
  "/me",
  restrictToAuthenticatedUser(),
  AuthController.handleMe,
);

authenticationRouter.post(
  "/logout",
  restrictToAuthenticatedUser(),
  AuthController.handleLogout,
);

authenticationRouter.get("/verify-email", AuthController.handleVerifyEmail);

authenticationRouter.post(
  "/resend-verification",
  validate(emailVerificationPayloadModel),
  restrictToAuthenticatedUser(),
  AuthController.handleResendVerificationEmail,
);

authenticationRouter.post("/refresh-token", AuthController.handleRefreshToken);

export default authenticationRouter;
