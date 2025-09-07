import express from "express";
import mongoose from "mongoose";
import { RegisteredUser } from "./Controllers/user.js";
const app = express();

app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(
    "mongodb+srv://mouneshv696:hIrzIi4ac7fPEnKv@cluster0.cdcuqxk.mongodb.net/",
    { dbName: "Nodejs" }
  )
  .then(() => console.log("MongoDB is Connected"))
  .catch((err) => console.log("error", err));

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.post("/form-submitted", RegisteredUser);

const port = 3000;
app.listen(port, () =>
  console.log(`Server is Running on http://localhost:${port}`)
);
