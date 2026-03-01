import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import {
  Home,
  BarChart2,
  PlusCircle,
  FileText,
  User,
  Moon,
  Sun,
  Bell,
} from "lucide-react";

const Layout = () => {
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const navItems = [
    { icon: Home, label: "Dashboard", path: "/" },
    { icon: BarChart2, label: "Roast", path: "/roast" },
    { icon: PlusCircle, label: "Build", path: "/builder", primary: true },
    { icon: FileText, label: "Fixes", path: "/fixes" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div className="min-h-screen flex flex-col pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--surface)]/80 backdrop-blur-md border-b border-[var(--border)] px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-xl">
            R
          </div>
          <span className="font-bold text-xl tracking-tight">ResumeIQ</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-[var(--border)] transition-colors relative">
            <Bell size={20} className="text-[var(--muted)]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--color-error)] rounded-full"></span>
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-[var(--border)] transition-colors"
          >
            {darkMode ? (
              <Sun size={20} className="text-[var(--muted)]" />
            ) : (
              <Moon size={20} className="text-[var(--muted)]" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>

      {/* Floating Bottom Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[var(--surface)] shadow-xl border border-[var(--border)] rounded-[var(--radius-xl)] px-6 py-3 flex items-center gap-8 z-50">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 relative ${item.primary ? "-mt-8" : ""}`}
            >
              {item.primary ? (
                <div className="w-14 h-14 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center shadow-lg shadow-[var(--color-primary)]/30 hover:scale-105 transition-transform">
                  <item.icon size={28} />
                </div>
              ) : (
                <>
                  <item.icon
                    size={24}
                    className={`${isActive ? "text-[var(--color-primary)]" : "text-[var(--muted)]"} transition-colors`}
                  />
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-2 w-1 h-1 rounded-full bg-[var(--color-primary)]"
                    />
                  )}
                </>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Layout;
