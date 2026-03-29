import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "@/api/api";

const extractUser = (responseData) => {
  return responseData?.data?.user || responseData?.user || responseData;
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data, { rejectWithValue }) => {
    try {
      const res = await API.post("/auth/login", data);
      return extractUser(res.data);
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  },
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (data, { rejectWithValue }) => {
    try {
      const res = await API.post("/auth/register", data);
      return extractUser(res.data);
    } catch (err) {
      return rejectWithValue(err.response?.data || "Registration failed");
    }
  },
);

export const getUserMe = createAsyncThunk(
  "auth/getUserMe",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/user/me");
      return extractUser(res.data);
    } catch (err) {
      return rejectWithValue(null);
    }
  },
);
