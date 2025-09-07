import { User } from "../Model/User.js";

export const RegisteredUser = async (req, res) => {
  //   console.log(req.body);

  try {
    let user = await User.create(req.body);
    res.json({
      message: "Form is submitted Succfully",
      NewUser: user,
      success: true,
    });
  } catch (error) {
    res.json({ message: error.message, success: false });
  }
};
