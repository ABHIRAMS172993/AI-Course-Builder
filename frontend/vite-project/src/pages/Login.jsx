import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import {
  FaGraduationCap,
  FaBrain,
  FaCheck,
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaRightToBracket,
  FaShieldHalved,
} from "react-icons/fa6";

const Login = () => {
  const navigate = useNavigate();
  const API = import.meta.env.VITE_API_URL || "/api";

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    if (errorMsg) setErrorMsg("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      setLoading(true);

      const response = await axios.post(`${API}/accounts/login/`, formData);

      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      const profile = await axios.get(`${API}/accounts/profile/`, {
        headers: {
          Authorization: `Bearer ${response.data.access}`,
        },
      });

      localStorage.setItem(
        "user",
        JSON.stringify({
          first_name: profile.data.first_name,
          last_name: profile.data.last_name,
          username: profile.data.username,
          email: profile.data.email,
        })
      );

      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      setErrorMsg(
        error.response?.data?.error ||
          error.response?.data?.detail ||
          "Invalid username or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 relative overflow-hidden">
      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Subtle Dot Grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 z-10 w-fit group">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform">
            <FaGraduationCap className="text-xl" />
          </div>
          <span className="font-extrabold text-xl text-white tracking-tight">
            AI Course Builder
          </span>
        </Link>

        {/* Rich Showcase Component */}
        <div className="relative z-10 my-auto py-8">
          <div className="relative max-w-md mx-auto bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
                  <FaBrain size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">
                    Full Stack AI Developer
                  </h4>
                  <p className="text-xs text-blue-200">12 Weeks • 10 hrs/week</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Progress Milestone</span>
                <span className="font-bold text-white">75%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
              </div>
            </div>

            <div className="mt-5 p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                  <FaCheck />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Next: Transformers & LLMs
                  </p>
                  <p className="text-[10px] text-slate-400">
                    3 Video Tutorials • 1 Quiz
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-blue-300">
                Week 4
              </span>
            </div>
          </div>

          <div className="mt-10 text-center max-w-md mx-auto">
            <h2 className="text-3xl font-extrabold tracking-tight leading-tight text-white">
              Your journey to{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                mastery
              </span>{" "}
              starts here.
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Log in to resume your personal roadmap, review quizzes, and
              download verified certificates.
            </p>
          </div>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors z-10 w-fit"
        >
          <FaArrowLeft size={12} />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex items-center justify-center p-5 sm:p-10 relative">
        {/* Soft Background Ambient Orbs */}
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl p-7 sm:p-10 border border-slate-200/80 shadow-xl shadow-slate-200/60">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between mb-7 pb-5 border-b border-slate-100">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/20">
                <FaGraduationCap className="text-white text-base" />
              </div>
              <span className="font-extrabold text-slate-900 tracking-tight">
                AI Course Builder
              </span>
            </Link>
            <Link
              to="/"
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
            >
              <FaArrowLeft size={10} /> Home
            </Link>
          </div>

          {/* Secure Login Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
            </span>
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
              Secure Login
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Welcome{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              back
            </span>
          </h1>
          <p className="text-slate-500 text-sm mt-2 mb-7">
            Enter your credentials to access your learning dashboard.
          </p>

          {/* Inline Error Alert */}
          {errorMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-700 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Username */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Username
              </label>
              <div className="relative group">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors text-sm" />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  required
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setErrorMsg(
                      "Please contact support or register a new account if you forgot your password."
                    )
                  }
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative group">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors text-sm" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-11 pr-11 py-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
                >
                  {showPassword ? <FaEyeSlash size={15} /> : <FaEye size={15} />}
                </button>
              </div>
            </div>

            {/* Remember */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 cursor-pointer"
                />
                <span className="text-xs sm:text-sm font-medium text-slate-600">
                  Keep me signed in
                </span>
              </label>

              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                <FaShieldHalved className="text-emerald-500" />
                JWT Secured
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-500 hover:to-indigo-500 text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all cursor-pointer"
            >
              <FaRightToBracket />
              <span>{loading ? "Signing in..." : "Sign In"}</span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="mx-3.5 text-slate-400 text-[11px] font-bold uppercase tracking-widest">
              or continue with
            </span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Centered Google Login */}
          <div className="flex justify-center">
            <GoogleLogin
              theme="outline"
              size="large"
              shape="pill"
              width="340"
              onSuccess={async (credentialResponse) => {
                try {
                  const response = await axios.post(
                    `${API}/accounts/google-login/`,
                    {
                      credential: credentialResponse.credential,
                    }
                  );

                  localStorage.setItem("access", response.data.access);
                  localStorage.setItem("refresh", response.data.refresh);

                  localStorage.setItem(
                    "user",
                    JSON.stringify({
                      first_name: response.data.first_name,
                      last_name: response.data.last_name,
                      username: response.data.username,
                      email: response.data.email,
                    })
                  );

                  navigate("/dashboard");
                } catch (err) {
                  console.error(err.response?.data || err);
                  setErrorMsg("Google Login failed. Please try again.");
                }
              }}
              onError={() => {
                setErrorMsg("Google Login failed. Please try again.");
              }}
            />
          </div>

          {/* Register Link */}
          <p className="mt-7 text-center text-sm text-slate-500">
            Don&apos;t have an account?
            <Link
              to="/register"
              className="text-blue-600 hover:text-blue-700 font-bold ml-1.5 hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
