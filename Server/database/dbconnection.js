import mongoose from "mongoose";

export const connection = () => {
  mongoose
    .connect(process.env.MONGO_URI, {
      dbName: "MERN_AUTH",
    })
    .then(() => {
      console.log("Connected to Database.");
    })
    .catch((err) => {
      console.log("Error while Database connection : ", err);
    });
};
