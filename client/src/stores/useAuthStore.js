import { create } from "zustand";
import axios from "axios";

export const useAuthStore = create((set) => ({
  user: null, // user will be null when user is not logged in




  signup: async (name, email, password, confirmPassword, ) => {

    // check if passsord macthed pn confirm password section only then move forward to signup
    if (password !== confirmPassword) {
      console.error("Passwords do not match.");
      return { success: false, message: "Passwords do not match." };
    }

    // if macthed then only move forward 

    try {
      // get from user frontend and send ti back
      const response = await axios.post("/api/auth/signup", {
        name,
        email,
        password,
        confirmPassword
      });
      // update user state with the newly created user data from backend res
      set({ user: response.data.user });
      console.log("Signup successful:", response.data);
      return { success: true, message: "Signup successful" };
      // return success status to indicate successful signup
    } catch (error) {
      console.error("Signup failed:", error);
      return {
        success: false,
        message: error.response.data.message || "Signup failed",
      };
    }
  },

  login: async (email, password, ) => {
    try {
      const response = await axios.post("/api/auth/login", { email, password,  });
      // update user state with the logged in user data from backend 
      set({ user: response.data.user });
      console.log("Login successful:", response.data);
      return { success: true, message: "Login successful", user: response.data.user }; // return success status to indicate successful login
      // return success status to indicate successful login
    } catch (error) {
      console.error("Login failed:", error);
      return {
        success: false,
        message: error.response.data.message || "Login failed",
      };
    }
  },
}));
