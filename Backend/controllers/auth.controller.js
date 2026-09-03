import User from "../models/user.model.js";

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
      const user = await User.create({ name, email, password }); // create new user

      // send response to client
      res.status(201).json({
        message: "User created successfully",
        user: { id: user._id, name: user.name, email: user.email, password: user.password },
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};
