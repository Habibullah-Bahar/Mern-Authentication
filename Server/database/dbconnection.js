import mongoose from "mongoose";
import dns from "dns";


dns.setServers(["8.8.8.8", "1.1.1.1"]);

let cached = global._mongoose;
if (!cached) cached = global._mongoose = { conn: null, promise: null };

export const connection = async () => {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGO_URI, {
        dbName: "MERN_AUTH",
        serverSelectionTimeoutMS: 8000,
        bufferCommands: false,
      })
      .then((m) => {
        console.log("Connected to Database.");
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        console.log("Error while Database connection : ", err);
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};