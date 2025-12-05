import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <p>© {new Date().getFullYear()} FoodDash. All rights reserved.</p>
        <div className="flex gap-4">
          <button className="hover:text-emerald-400">Privacy Policy</button>
          <button className="hover:text-emerald-400">Terms</button>
          <button className="hover:text-emerald-400">Support</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
