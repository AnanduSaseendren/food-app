import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [mode, setMode] = useState("login"); 
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password || (mode === "register" && !form.name)) {
      setError("Please fill in all required fields.");
      return;
    }

    if (mode === "login") {
      const res = login(form.email, form.password);
      if (!res.success) {
        setError(res.message || "Login failed");
        return;
      }
    } else {
      const res = register({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      if (!res.success) {
        setError(res.message || "Registration failed");
        return;
      }
    }

    navigate("/");
  };

  return (
    <div className="min-h-[calc(100vh-4rem-3.5rem)] flex items-center justify-center px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900/70 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl"
      >
        {/* Toggle */}
        <div className="flex mb-5 bg-slate-800/70 rounded-2xl p-1">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 py-2 text-sm rounded-xl transition ${
              mode === "login"
                ? "bg-emerald-500 text-slate-950 font-semibold"
                : "text-slate-300"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode("register")}
            className={`flex-1 py-2 text-sm rounded-xl transition ${
              mode === "register"
                ? "bg-emerald-500 text-slate-950 font-semibold"
                : "text-slate-300"
            }`}
          >
            Register
          </button>
        </div>

        <div className="space-y-1 mb-5">
          <h1 className="text-xl sm:text-2xl font-bold">
            {mode === "login" ? "Welcome back" : "Create an account"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            {mode === "login"}
          </p>
        </div>

        {error && (
          <p className="mb-3 text-xs text-red-400 bg-red-900/30 border border-red-700/70 rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div className="space-y-1 text-sm">
              <label htmlFor="name" className="block text-slate-200">
                Full name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                className="w-full rounded-2xl bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 outline-none px-3 py-2 text-sm"
              />
            </div>
          )}
          <div className="space-y-1 text-sm">
            <label htmlFor="email" className="block text-slate-200">
              Email
            </label>
            <input
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              className="w-full rounded-2xl bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 outline-none px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-1 text-sm">
            <label htmlFor="password" className="block text-slate-200">
              Password
            </label>
            <input
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              type="password"
              className="w-full rounded-2xl bg-slate-950 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/40 outline-none px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-1 py-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400"
          >
            {mode === "login" ? "Login" : "Register"}
          </button>
        </form>

        {mode === "login" && (
          <p className="mt-4 text-[11px] text-slate-500">
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default Auth;
