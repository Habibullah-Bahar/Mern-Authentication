import ErrorHandler from "../middleware/ErrorMiddleware.js";
import { catchAsyncError } from "../middleware/catchAsyncError.js";
import { User } from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";
import { sendToken } from "../utils/sendToken.js";
import crypto from "crypto";

export const register = catchAsyncError(async (req, res, next) => {
  const { name, email, phone, password, verificationMethod } = req.body;

  if (!name || !email || !phone || !password || !verificationMethod) {
    return next(new ErrorHandler("All fields are required.", 400));
  }

  if (!validatePhoneNumber(phone)) {
    return next(new ErrorHandler("Invalid Phone Number.", 400));
  }

  if (verificationMethod !== "email") {
    return next(new ErrorHandler("Invalid verification method.", 400));
  }

  const existingUser = await User.findOne({ email, accountVerified: true });
  if (existingUser) {
    return next(new ErrorHandler("Email Already Used", 400));
  }

  const registrationAttemptsByUser = await User.countDocuments({
    email,
    accountVerified: false,
    createdAt: { $gte: new Date(Date.now() - 60 * 60 * 1000) },
  });

  if (registrationAttemptsByUser >= 3) {
    return next(
      new ErrorHandler(
        "You have exceeded the maximum number of attempts (3). Please try again after 1 hour.",
        400, 
      ),
    );
  }

  const user = await User.create({ name, email, phone, password });

  const verificationCode = user.generateVerificationCode();
  await user.save();
  try {
    await sendVerificationCode(verificationCode, email);
  } catch (error) {
    await User.deleteOne({ _id: user._id });
    throw error;
  }

  res.status(200).json({
    success: true,
    message: "Verification code sent to your email.",
  });
});

function validatePhoneNumber(phone) {
  return /^\+8801[3-9]\d{8}$/.test(phone);
}

async function sendVerificationCode(verificationCode, email) {
  try {
    const message = generateEmailTemplate(verificationCode);
    await sendEmail({ email, subject: "Your Verification Code", message });
  } catch (error) {
    console.error(error);
    throw new ErrorHandler("Failed to send verification code.", 500);
  }
}

function generateEmailTemplate(verificationCode) {
  return `
    <div style="background:#f4f4f7;padding:32px 16px;font-family:Arial,sans-serif;">
      <div style="max-width:480px;margin:0 auto;background:#ffffff;border-radius:8px;padding:32px;text-align:center;">
        <h2 style="color:#222222;margin:0 0 16px;">Verify Your Email</h2>
        <p style="color:#555555;font-size:15px;">
          Use the verification code below to complete your registration.
        </p>
        <div style="display:inline-block;margin:20px 0;padding:14px 28px;background:#eef2ff;border-radius:6px;font-size:32px;font-weight:bold;letter-spacing:6px;color:#4f46e5;">
          ${verificationCode}
        </div>
        <p style="color:#555555;font-size:14px;">This code will expire in 10 minutes.</p>
        <p style="color:#999999;font-size:12px;margin-top:24px;">
          If you did not request this, please ignore this email.
        </p>
      </div>
    </div>
  `;
}

export const verifyOTP = catchAsyncError(async (req, res, next) => {
  const { email, OTP } = req.body;
  if (!email || !OTP) {
    return next(new ErrorHandler("Email and OTP are required.", 400));
  }
  const userAllEntries = await User.find({
    email,
    accountVerified: false,
  }).sort({ createdAt: -1 });

  if (userAllEntries.length === 0) {
    return next(new ErrorHandler("User Not Found.", 400));
  }

  let user = userAllEntries[0];
  if (user.verificationCode !== Number(OTP)) {
    return next(new ErrorHandler("Invalid OTP.", 400));
  }
  if (Date.now() > new Date(user.verificationCodeExpire).getTime()) {
    return next(new ErrorHandler("OTP Expired.", 400));
  }

  await User.deleteMany({
    _id: { $ne: user._id },
    email,
    accountVerified: false,
  });
  user.accountVerified = true;
  user.verificationCode = null;
  user.verificationCodeExpire = null;

  await user.save({ validateModifiedOnly: true });

  sendToken(user, 200, "Account Verified", res);
});

export const login = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new ErrorHandler("Email and Password are required.", 400));
  }
  const user = await User.findOne({ email, accountVerified: true }).select(
    "+password",
  );

  if (!user) return next(new ErrorHandler("Invalid email or password.", 400));

  const isPasswordMatched = await user.comparePassword(password);
  if (!isPasswordMatched) {
    return next(new ErrorHandler("Invalid email or password.", 400));
  }

  sendToken(user, 200, "User logged in successfully.", res);
});

export const logout = catchAsyncError(async (req, res, next) => {
  res
    .status(200)
    .cookie("authToken", "", {
      expires: new Date(Date.now()),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    })
    .json({
      success: true,
      message: "Logged out successfully.",
    });
});

export const getUser = catchAsyncError(async (req, res, next) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    user,
  });
});

export const forgotPassword = catchAsyncError(async (req, res, next) => {
  const user = await User.findOne({
    email: req.body.email,
    accountVerified: true,
  });

  if (!user) return next(new ErrorHandler("User not Found.", 404));

  const resetToken = user.generateResetPasswordToken();
  await user.save({ validateBeforeSave: false });

  const resetPasswordURL = `${process.env.FRONTEND_URI}/password/reset/${resetToken}`;

  const message = `Your Reset Password Token is : \n\n${resetPasswordURL}\n\n if you have not requested this email then please ignore it.`;

  try {
    await sendEmail({
      email: user.email,
      subject: "MERN AUTHENTICATION APP RESET PASSWORD",
      message,
    });
    res.status(200).json({
      success: true,
      message: `Email sent to ${user.email} Successfully.`,
    });
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });

    return next(
      new ErrorHandler(
        error.message || "Cannot send reset password token",
        500,
      ),
    );
  }
});

export const resetPassword = catchAsyncError(async (req, res, next) => {
  const { token } = req.params;
  const resetPasswordToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
  const user = await User.findOne({
    resetPasswordToken,
    resetPasswordExpire: { $gt: Date.now() },
  });
  if (!user)
    return next(
      new ErrorHandler(
        "Reset Password token is invalid or has been expired.",
        400,
      ),
    );
  const { password, confirmPassword } = req.body;
  if (!password || !confirmPassword) {
  return next(
    new ErrorHandler("Password and confirm password are required.", 400),
  );
}
  if (password !== confirmPassword)
    return next(new ErrorHandler("Password doesnot match.", 400));

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();
  
  sendToken(user, 200, "Reset Passowrd Successfully.", res);
});
