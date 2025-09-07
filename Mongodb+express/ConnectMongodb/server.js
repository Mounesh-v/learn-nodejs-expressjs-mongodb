import express from "express";
import mongoose from "mongoose";
const app = express();

mongoose
  .connect(
    "mongodb+srv://mouneshv696:hIrzIi4ac7fPEnKv@cluster0.cdcuqxk.mongodb.net/",
    { dbName: "Nodejs" }
  )
  .then(() => console.log("MongoDB is Connected"))
  .catch((err) => console.log("error", err));

const port = 3000;
app.listen(port, () =>
  console.log(`Server is Running on http://localhost:${port}`)
);
