import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { redis } from "../lib/redis.js";

const generateToken = (userId) => {
  // create access token
  const accessToken = jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "15m", // access token expires in 15 minutes
  });

  // create referesh token
  const refreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d", // refresh token expires in 7 days
  });

  // return both tokens
  return { accessToken, refreshToken };
};

// store referest token in redis with user id as key and referesh token as value
const storeRefereshToken = async (userId, refreshToken) => {
  try {
    await redis.set(
      `refreshToken:${userId}`,
      refreshToken,
      "EX",
      7 * 24 * 60 * 60,
    ); // set expiry to 7 days // EX means expire (automatically delete after 7 days)
  } catch (error) {
    console.error("Error storing refresh token in Redis:", error);
  }
};

// fucn to set all cokkies which take respone, access token and refresh token as params
const setCookies = (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, {
    // accesstoken inside quotes is a key and accessToken is a value
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // set secure flag in production
    sameSite: "strict", // prevent CSRF attacks
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  res.cookie("refreshToken", refreshToken, {
    // same as above but for refresh token
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // set secure flag in production
    sameSite: "strict", // prevent CSRF attacks
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};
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

      // user authentication token generationq
      // func to geenrate access and refresh token
      const { accessToken, refreshToken } = generateToken(user._id); // return in object destructuring

      // store referesh token in redis with user id as key and referesh token as value
      await storeRefereshToken(user._id, refreshToken);

      // set cookies
      setCookies(res, accessToken, refreshToken);

      // send response to client
      res.status(201).json({
        message: "User created successfully",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          password: user.password,
          role: user.role,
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

    console.log("Email received:", email);
    console.log("User found:", !!userExist);
    console.log("Password matched:", isMatch);

    // same message for both cases so attackers can't tell which emails exist
    if (!userExist || !isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // user authentication token generation
    // func to geenrate access and refresh token
    const { accessToken, refreshToken } = generateToken(userExist._id); // return in object destructuring

    // store referesh token in redis with user id as key and referesh token as value
    await storeRefereshToken(userExist._id, refreshToken);

    // set cookies
    setCookies(res, accessToken, refreshToken);

    // send response to client
    res.status(200).json({
      message: "User logged in successfully",
      user: {
        id: userExist._id,
        name: userExist.name,
        email: userExist.email,
        role: userExist.role,
      },
    });
  } catch (error) {
      console.log("Login error:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
