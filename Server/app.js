import express from "express";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connection } from "./database/dbconnection.js";
import { errorMiddleware } from "./middleware/ErrorMiddleware.js";
import userRouter from "./routes/userRouter.js";

export const app = express();
config({ path: "./config.env" });

app.use(
  cors({
    origin: [process.env.FRONTEND_URI],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/user", userRouter);

// http://localhost:3000/api/v1/user/register

app.use(async (req, res, next) => {
  try {
    await connection();
    next();
  } catch (err) {
    next(err);
  }
});

app.use(errorMiddleware);

export default app;
