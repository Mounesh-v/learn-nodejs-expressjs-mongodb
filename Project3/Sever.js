import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { connect_Mongo } from "./Models/db.js";
import { UplodingMulter } from "./Controller/multer.js";
import { userRegister, userLogin } from "./Controller/user.js";
const app = express();

app.use(express.urlencoded({extended: true}))

connect_Mongo();

app.get("/", (req, res) => {
  res.render("login.ejs");
});
app.get("/register", (req, res) => {
  res.render("register.ejs");
});

app.post("/register", UplodingMulter, userRegister);
app.post("/login", userLogin);

const port = 1000;
app.listen(port, () => console.log(`Server is Running on ${port}`));
