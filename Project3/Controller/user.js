import dotenv from "dotenv";
dotenv.config();
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { User } from "../Models/user.js";

// Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUDNAME,
  api_key: process.env.CLOUDINARY_API,
  api_secret: process.env.CLOUDINARY_SECRET,
});

export const userRegister = async (req, res) => {
  const file = req.file.path;

  const { name, email, password } = req.body;

  //   Upload Cloudinary
  const cloudinaryRes = await cloudinary.uploader.upload(file, {
    folder: "Image_Uploader",
  });

  //   Creating User
  const db = await User.create({
    name,
    email,
    password,
    filename: file.originalname,
    public_id: cloudinaryRes.public_id,
    imgUrl: cloudinaryRes.secure_url,
  });

  res.redirect("/");
};

export const userLogin = async (req, res) => {
  console.log("Hello")
  const { email, password } = req.body;
  let user = await User.findOne({ email });
  if (!user) {
    res.render("login.ejs");
  } else if (user.password != password) {
    res.render("login.ejs");
  } else {
    res.render("profile.ejs", { user });
  }
};
