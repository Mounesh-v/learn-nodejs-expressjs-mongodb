import mongoose from "mongoose";

export const connect_Mongo = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_URI, { dbName: "users" });
    console.log("MongoDb is Connected");
  } catch (error) {
    console.log("error", error);
  }
};
