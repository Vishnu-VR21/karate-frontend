import { useState } from "react";
import { motion } from "framer-motion";
import officialLogo from "/offical_logo.jpeg";
import axios from "axios";
import { toast } from "sonner";
import config from "../../utlis/config";
import { useNavigate } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);

    if (errors.username && value.trim()) {
      setErrors((prev) => ({
        ...prev,
        username: "",
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (errors.password && value.trim()) {
      setErrors((prev) => ({
        ...prev,
        password: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!validate()) return;

    try {
      setLoading(true);

      const response = await axios.post(`${config.baseurl}admin_login/`, {
        username: username.trim(),
        password,
      });

      const { token, user, dashboard_url } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Welcome Admin");

      navigate(dashboard_url || "/admin_dashboard/");
    } catch (error) {
      console.error("Admin login failed:", error);

      const errorMessage =
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Unable to login. Please check your username and password.";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#f4f0e7] text-[#181715] flex items-center justify-center px-6 sm:px-10 py-10 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-10 sm:right-[5%] text-[18rem] sm:text-[25rem] lg:text-[32rem] font-serif text-[#a92129]/[0.035] leading-none select-none">
          心
        </div>

        <div className="absolute left-[8%] bottom-[12%] w-32 h-px bg-[#b08a52]/60" />
        <div className="absolute left-[8%] bottom-[12%] w-px h-20 bg-[#b08a52]/30" />

        <div className="absolute right-[8%] top-[18%] w-20 h-px bg-[#a92129]/30" />
        <div className="absolute right-[8%] top-[18%] w-px h-12 bg-[#a92129]/20" />
      </div>

      <div className="relative w-full max-w-md py-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center"
        >
          <div className="flex justify-center mb-6">
            <div className="relative w-28 h-28 border border-[#b08a52]/50 p-2 flex items-center justify-center bg-[#f4f0e7]">
              <div className="absolute inset-2 border border-[#a92129]/25" />

              <img
                src={officialLogo}
                alt="Goju Ryu Okinawa"
                className="relative w-full h-full object-contain"
              />
            </div>
          </div>

          <h2 className="text-xs tracking-[0.35em] uppercase text-[#a92129] font-semibold mb-3">
            Goju Ryu Okinawa
          </h2>

          <h1 className="font-serif text-5xl sm:text-6xl leading-[0.9]">
            Welcome
            <br />
            <span className="text-[#a92129] italic">back.</span>
          </h1>

          <p className="mt-4 text-sm tracking-[0.25em] uppercase text-[#181715]/60 font-semibold">
            Admin Login
          </p>

          <p className="mt-5 text-sm sm:text-base text-[#181715]/55 leading-7">
            Sign in to access the Goju Ryu Okinawa administration panel.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.15,
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 bg-[#e9e2d5] border border-[#181715]/10 p-7 sm:p-9"
        >
          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label
                htmlFor="username"
                className="block text-xs tracking-[0.25em] uppercase text-black font-semibold mb-3"
              >
                Username
              </label>

              <input
                id="username"
                type="text"
                value={username}
                onChange={handleUsernameChange}
                placeholder="Enter your username"
                disabled={loading}
                autoComplete="username"
                className={`w-full bg-[#f4f0e7] px-4 py-4 text-[#181715] placeholder:text-[#181715]/35 outline-none transition-all duration-300 disabled:opacity-60 border-b ${
                  errors.username
                    ? "border-[#a92129]"
                    : "border-[#181715]/20 focus:border-[#a92129]"
                }`}
              />

              {errors.username && (
                <p className="mt-2 text-xs text-[#a92129]">{errors.username}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs tracking-[0.25em] uppercase text-black font-semibold mb-3"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="Enter your password"
                disabled={loading}
                autoComplete="current-password"
                className={`w-full bg-[#f4f0e7] px-4 py-4 text-[#181715] placeholder:text-[#181715]/35 outline-none transition-all duration-300 disabled:opacity-60 border-b ${
                  errors.password
                    ? "border-[#a92129]"
                    : "border-[#181715]/20 focus:border-[#a92129]"
                }`}
              />

              {errors.password && (
                <p className="mt-2 text-xs text-[#a92129]">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full mt-3 py-4 flex items-center justify-center gap-3 text-sm tracking-[0.2em] uppercase font-semibold transition-all duration-300 ${
                loading
                  ? "bg-[#181715]/70 cursor-not-allowed"
                  : "bg-[#a92129] hover:bg-[#8f1c23] cursor-pointer"
              } text-[#f4f0e7]`}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#f4f0e7]/30 border-t-[#f4f0e7] rounded-full animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-10 pb-6 flex items-center justify-center gap-4"
        >
          <span className="w-8 h-px bg-[#b08a52]/50" />

          <span className="text-[10px] tracking-[0.3em] uppercase text-[#181715]/40">
            Train · Lead · Inspire
          </span>

          <span className="w-8 h-px bg-[#b08a52]/50" />
        </motion.div>
      </div>
    </div>
  );
}
