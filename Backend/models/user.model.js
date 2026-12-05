import mongoose from "mongoose";

// Schema for user model

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is Required"], // custome msg
    },
    email: {
      type: String,
      required: [true, "Email is Required"], // custome msg
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Password is Required"], // custome msg
    },
    role:{
      type: String,
      enum: ["user", "admin"], // only allow these two values
      default: "user", // default value is user for now
    }
  },
  {
    timestamps: true, // automatically add createdAt and updatedAt fields
  },
);

// create user model using the schema
const User = mongoose.model("User", userSchema);

// export the user model to use in other files
export default User;
