import { create } from "zustand";
import API from "../api/api";

const useUserStore = create((set) => ({
  user: null,
  credits: 0,
  referrals: [],
  loading: false,
  error: null,

  login: async (email, password) => {
    try {
      set({ loading: true });
      const { data } = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      set({ user: data.user, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || "Login failed", loading: false });
    }
  },

  register: async (name, email, password, referralCode) => {
    try {
      set({ loading: true });
      const { data } = await API.post("/auth/register", { name, email, password, referralCode });
      localStorage.setItem("token", data.token);
      set({ user: data.user, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || "Registration failed", loading: false });
    }
  },

  fetchDashboard: async () => {
    try {
      const { data } = await API.get("/dashboard");
      set({
        referrals: data.referrals,
        credits: data.user.credits,
        user: data.user,
      });
    } catch (err) {
      set({ error: "Failed to fetch dashboard" });
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, credits: 0, referrals: [] });
  },
}));

export default useUserStore;
