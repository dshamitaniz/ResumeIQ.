import React from "react";
import { motion } from "motion/react";
import {
  Download,
  Star,
  Trophy,
  TrendingUp,
  CheckCircle,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

const SuccessState = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="space-y-8 min-h-[80vh] flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Card */}
        <div className="space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-[var(--foreground)] mb-6 leading-tight">
              YOUR RESUME HAS{" "}
              <span className="text-[var(--color-success)]">8 SECONDS</span>.
              <br />
              THEY COUNTED.
            </h1>
            <p className="text-xl text-[var(--muted)] max-w-xl mx-auto lg:mx-0">
              Your resume is now optimized for ATS and human recruiters. You're
              ready to land your dream job.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <button className="bg-[var(--color-success)] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-3">
              <Download size={24} /> Download Perfected Resume
            </button>
            <Link
              to="/"
              className="bg-[var(--surface)] text-[var(--foreground)] border-2 border-[var(--border)] px-8 py-4 rounded-full font-bold text-lg hover:bg-[var(--background)] transition-colors text-center"
            >
              Back to Dashboard
            </Link>
          </motion.div>
        </div>

        {/* Right Cards */}
        <div className="space-y-6 relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 to-blue-500/20 blur-3xl rounded-full -z-10"></div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[var(--surface)] rounded-[var(--radius-xl)] p-8 shadow-xl border border-[var(--color-success)]/30 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
            <div className="flex justify-center mb-4">
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={32} fill="currentColor" />
                ))}
              </div>
            </div>
            <h2 className="text-6xl font-black text-[var(--color-success)] mb-2">
              98%
            </h2>
            <p className="text-lg font-bold text-[var(--muted)] uppercase tracking-widest">
              Elite Status Achieved
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-[var(--surface)] rounded-[var(--radius-xl)] p-6 shadow-md border border-[var(--border)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-[var(--color-error)]">
                  <Zap size={20} />
                </div>
                <h3 className="font-bold text-[var(--muted)]">
                  Roast Defeated
                </h3>
              </div>
              <p className="text-3xl font-black mb-1">0</p>
              <p className="text-sm text-[var(--muted)]">
                Critical errors remaining.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-[var(--surface)] rounded-[var(--radius-xl)] p-6 shadow-md border border-[var(--border)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-[var(--color-primary)]">
                  <TrendingUp size={20} />
                </div>
                <h3 className="font-bold text-[var(--muted)]">Impact Gains</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm font-bold text-[var(--color-success)]">
                  <CheckCircle size={16} /> +15 Power Verbs
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-[var(--color-success)]">
                  <CheckCircle size={16} /> +8 Metrics Added
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SuccessState;
