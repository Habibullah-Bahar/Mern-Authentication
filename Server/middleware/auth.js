import jwt from "jsonwebtoken";
import { catchAsyncError } from "./catchAsyncError.js";
import ErrorHandler from "./ErrorMiddleware.js";
import { User } from "../models/userModel.js";

export const isAuthenticated = catchAsyncError(async (req, res, next) => {
  const { authToken } = req.cookies;
  if (!authToken) {
    return next(new ErrorHandler("User is not authenticated.", 401));
  }
  const decoded = jwt.verify(authToken, process.env.JWT_SECRET_KEY);

  const user = await User.findById(decoded.id);

  if (!user || !user.accountVerified)
    return next(new ErrorHandler("User is not authenticated.", 401));

  req.user = user;

  next();
});
