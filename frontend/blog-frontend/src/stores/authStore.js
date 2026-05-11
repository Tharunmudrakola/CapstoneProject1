import { create } from "zustand";
import axios from "axios";
import { toast } from "react-hot-toast";

export const useAuth = create((set) => ({

  currentUser: null,
  loading: false,
  isAuthenticated: false,
  error: null,

  // LOGIN
  login: async (userCredWithRole) => {

    const { role, ...userCred } = userCredWithRole;

    try {

      set({ loading: true, error: null });

      const res = await axios.post(
        "http://localhost:4000/common-api/login",
        userCred,
        { withCredentials: true }
      );

      const user = res.data.payload;

      if (user.role.toLowerCase() !== role.toLowerCase()) {

        toast.error("Selected role does not match your account");

        set({
          loading: false,
          isAuthenticated: false,
          currentUser: null
        });

        return { success: false };
      }

      toast.success("Login successful");

      set({
        loading: false,
        isAuthenticated: true,
        currentUser: user
      });

      return { success: true, role };

    } catch (err) {

      const message =
        err.response?.data?.message || "Login failed";

      toast.error(message);

      set({
        loading: false,
        isAuthenticated: false,
        currentUser: null,
        error: message
      });

      return { success: false };
    }
  },

  // LOGOUT
  logout: async () => {

    try {

      await axios.post(
        "http://localhost:4000/common-api/logout",
        {},
        { withCredentials: true }
      );

     

      set({
        currentUser: null,
        isAuthenticated: false,
        loading: false,
        error: null
      });

      return { success: true };

    } catch (err) {

      

      return { success: false };
    }

  }

}));