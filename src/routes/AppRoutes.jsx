import { Routes, Route, useLocation } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";
import AuthLayout from "@/layouts/AuthLayout";

import Login from "@/pages/auth/Login";
import Home from "@/pages/Home/Home";
import ProtectedRoute from "./ProtectedRoute";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { getUserMe } from "@/store/auth/auth.service";

export default function AppRoutes() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  useEffect(() => {
    dispatch(getUserMe());
  }, [pathname, dispatch]);

  return (
    <Routes>
      {/* Auth Pages */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login />} />
      </Route>

      {/* Main App Pages */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/home" element={<Home />} />
        </Route>
      </Route>
    </Routes>
  );
}
