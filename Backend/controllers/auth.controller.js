import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// Signup controller func
export const signup = async (req, res) => {
  // gett user data from req body
  const { name, email, password } = req.body;
  try {
    // check user exist or not
    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(400).json({ message: "User already exists" });
    } else {
      // hash password
      const salt = await bcrypt.genSalt(10); // generate salt randomly
      const hashingPass = await bcrypt.hash(password, salt); // hash password with using that salt
      const user = await User.create({ name, email, password: hashingPass }); // create new user

      // send response to client
      res.status(201).json({
        message: "User created successfully",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          password: user.password,
          role: user.role
        },
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Login Contorller func
export const login = async (req, res) => {
  // get user data from req f=body
  const { email, password } = req.body;
  try {
    // check user exist or not
    const userExist = await User.findOne({ email });

    // compare typed password with the stored hash
    const isMatch = userExist
      ? await bcrypt.compare(password, userExist.password)
      : false;

    // same message for both cases so attackers can't tell which emails exist
    if (!userExist || !isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // send response to client
    res.status(200).json({
      message: "User logged in successfully",
      user: {
        id: userExist._id,
        name: userExist.name,
        email: userExist.email,
        role: userExist.role
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
