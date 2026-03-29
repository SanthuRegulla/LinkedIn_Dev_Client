import { useDispatch, useSelector } from "react-redux";
import { loginUser, registerUser } from "@/store/auth/auth.service";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const isRegister = location.pathname === "/register";

  const { loading, error } = useSelector((state) => state.authReducer);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const action = isRegister ? registerUser : loginUser;

      const payload = isRegister
        ? form
        : {
            email: form.email,
            password: form.password,
          };

      await dispatch(action(payload)).unwrap();

      navigate("/home");
    } catch (err) {
      console.log("Auth error:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5">
      <div>
        <h2 className="text-2xl font-bold">
          {isRegister ? "Create your account" : "Welcome back"}
        </h2>
        <p className="text-gray-500 text-sm">
          {isRegister
            ? "Start building your developer profile today"
            : "Sign in to your developer account"}
        </p>
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      {isRegister && (
        <div className="space-y-2">
          <Label>Full name</Label>
          <Input
            placeholder="Alex Johnson"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
      )}
      <div className="space-y-2">
        <Label>Email</Label>
        <Input
          type="email"
          placeholder="you@example.com"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      <div className="space-y-2">
        <Label>Password</Label>

        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder={isRegister ? "Create a strong password" : "••••••••"}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="pr-10"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
      <Button className="w-full" disabled={loading}>
        {loading
          ? isRegister
            ? "Creating account..."
            : "Signing in..."
          : isRegister
            ? "Create account"
            : "Sign in"}
      </Button>
      <p className="text-sm text-center text-gray-500">
        {isRegister ? (
          <>
            Already have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Sign in
            </span>
          </>
        ) : (
          <>
            Don’t have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => navigate("/register")}
            >
              Create account
            </span>
          </>
        )}
      </p>
      <Separator />
      <div className="space-y-4">
        <p className="text-center text-sm text-gray-400">Or continue with</p>

        <div className="flex gap-4 w-full">
          <Button
            type="button"
            variant="outline"
            className="flex-1 rounded-xl border-gray-300 text-gray-700 flex items-center justify-center gap-2"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
              className="w-4 h-4"
            />
            GitHub
          </Button>

          <Button
            type="button"
            variant="outline"
            className="flex-1 rounded-xl border-gray-300 text-gray-700 flex items-center justify-center gap-2"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
              className="w-4 h-4"
            />
            Google
          </Button>
        </div>
      </div>
    </form>
  );
}
