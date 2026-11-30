import { create } from "zustand";
import axios from "axios";

export const useAuthStore = create((set) => ({
  user: null, // user will be null when user is not logged in

  login: async (email, password) => {
    try {
      const response = await axios.post("/api/auth/login", { email, password });
      // update user state with the logged in user data from backend res
      set({ user: response.data.user });
      console.log("Login successful:", response.data);
      return { success: true, message: "Login successful" };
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
