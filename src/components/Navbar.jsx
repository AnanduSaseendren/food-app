// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive ? "bg-emerald-500 text-slate-900" : "hover:bg-slate-800"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur border-b border-slate-800">
      <nav className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-emerald-500 to-lime-400 flex items-center justify-center text-slate-950 font-black">
            FD
          </span>
          <span className="font-semibold text-lg tracking-tight">
            FoodDash
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/menu" className={navLinkClass}>
            Menu
          </NavLink>

          {/* Cart badge */}
          <button
            type="button"
            className="relative px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-800"
          >
            Cart
            {totalItems > 0 && (
              <span className="ml-1 inline-flex min-w-[1.6rem] h-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-semibold text-slate-900">
                {totalItems}
              </span>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-300">
                Hi, <span className="font-semibold">{user.name}</span>
              </span>
              <button
                onClick={handleLogout}
                className="text-sm px-3 py-2 rounded-lg border border-slate-700 hover:bg-slate-800"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate("/auth")}
              className="text-sm px-3 py-2 rounded-lg bg-emerald-500 text-slate-900 font-semibold hover:bg-emerald-400"
            >
              Login / Register
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg hover:bg-slate-800"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Open main menu</span>
          <div className="space-y-1.5">
            <span className="block w-5 h-0.5 bg-slate-100"></span>
            <span className="block w-5 h-0.5 bg-slate-100"></span>
            <span className="block w-5 h-0.5 bg-slate-100"></span>
          </div>
        </button>
      </nav>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950">
          <div className="px-4 py-3 space-y-2">
            <NavLink
              to="/"
              className={navLinkClass}
              onClick={() => setOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/menu"
              className={navLinkClass}
              onClick={() => setOpen(false)}
            >
              Menu
            </NavLink>
            <div className="flex items-center justify-between">
              <span className="text-sm">
                Cart
                {totalItems > 0 && (
                  <span className="ml-2 inline-flex min-w-[1.6rem] h-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-semibold text-slate-900">
                    {totalItems}
                  </span>
                )}
              </span>
            </div>

            {user ? (
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800 mt-2">
                <span className="text-sm">
                  Hi, <span className="font-semibold">{user.name}</span>
                </span>
                <button
                  onClick={() => {
                    handleLogout();
                    setOpen(false);
                  }}
                  className="text-xs px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setOpen(false);
                  navigate("/auth");
                }}
                className="w-full text-sm px-3 py-2 rounded-lg bg-emerald-500 text-slate-900 font-semibold hover:bg-emerald-400 mt-2"
              >
                Login / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
