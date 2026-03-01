import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  BarChart3, 
  Plus, 
  FileText, 
  User, 
  TrendingUp, 
  Clock, 
  Award,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  Linkedin,
  Target
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useResumeStore } from '../store/useResumeStore';

const Dashboard = () => {
  const { resumeData, roastData, sessions } = useResumeStore();

  const score = roastData?.overall_score || 0;
  const percentile = roastData?.percentile || 0;

  return (
    <div className="space-y-8 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[var(--radius-2xl)] bg-[var(--surface)] p-8 md:p-12 border border-[var(--border)] shadow-xl">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[var(--color-primary)] opacity-5 blur-[100px] rounded-full" />
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-none mb-6">
            YOUR RESUME HAS <span className="text-[var(--color-primary)]">8 SECONDS.</span><br />
            MAKE THEM COUNT.
          </h1>
          <p className="text-lg text-[var(--muted)] mb-8 font-medium">
            AI-powered analysis, instant rewrites, and ATS optimization to help you land your dream job.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/builder" 
              className="bg-[var(--color-primary)] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-blue-500/20"
            >
              <Plus size={20} /> Upload Resume
            </Link>
            <Link 
              to="/gap-analysis" 
              className="bg-[var(--background)] text-[var(--foreground)] px-8 py-4 rounded-xl font-bold border border-[var(--border)] hover:bg-[var(--surface)] transition-all flex items-center gap-2"
            >
              <Target size={20} /> Gap Analysis
            </Link>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Score Card */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-[var(--surface)] p-8 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm flex flex-col items-center justify-center text-center group"
        >
          <div className="relative w-40 h-40 mb-6">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="transparent" stroke="var(--background)" strokeWidth="8" />
              <motion.circle 
                cx="50" cy="50" r="45" fill="transparent" 
                stroke={score > 80 ? 'var(--color-success)' : score > 50 ? 'var(--color-warning)' : 'var(--color-error)'}
                strokeWidth="8" 
                strokeDasharray="282.7" 
                strokeDashoffset={282.7 - (282.7 * score) / 100}
                strokeLinecap="round"
                initial={{ strokeDashoffset: 282.7 }}
                animate={{ strokeDashoffset: 282.7 - (282.7 * score) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black">{score || '--'}</span>
              <span className="text-xs font-bold text-[var(--muted)] uppercase tracking-widest">Score</span>
            </div>
          </div>
          <h3 className="text-xl font-bold mb-2">Resume Health</h3>
          <p className="text-sm text-[var(--muted)] font-medium">
            {!score ? 'Upload a resume to get your first score.' : score > 80 ? 'Excellent! You\'re in the top tier.' : score > 50 ? 'Good, but needs optimization.' : 'Critical errors detected. Fix now.'}
          </p>
          {percentile > 0 && (
            <div className="mt-4 px-4 py-1 bg-blue-50 dark:bg-blue-900/20 text-[var(--color-primary)] text-xs font-bold rounded-full">
              Top {100 - percentile}% of applicants
            </div>
          )}
        </motion.div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <div className="bg-[var(--surface)] p-6 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-[var(--color-success)]">
                <TrendingUp size={20} />
              </div>
              <span className="text-xs font-bold text-[var(--color-success)] bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded">+12%</span>
            </div>
            <div className="text-3xl font-black mb-1">142</div>
            <div className="text-sm font-bold text-[var(--muted)] uppercase tracking-wider">Profile Views</div>
          </div>
          
          <div className="bg-[var(--surface)] p-6 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-[var(--color-primary)]">
                <Award size={20} />
              </div>
              <span className="text-xs font-bold text-[var(--muted)]">Active</span>
            </div>
            <div className="text-3xl font-black mb-1">8</div>
            <div className="text-sm font-bold text-[var(--muted)] uppercase tracking-wider">Job Applications</div>
          </div>
        </div>

        {/* Recent Activity / History */}
        <div className="bg-[var(--surface)] p-8 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Recent Scans</h3>
            <Link to="/resumes" className="text-xs font-bold text-[var(--color-primary)] hover:underline">View All</Link>
          </div>
          <div className="space-y-4">
            {sessions && sessions.length > 0 ? sessions.slice(0, 3).map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-[var(--background)] transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--background)] flex items-center justify-center text-[var(--color-primary)]">
                    <FileText size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold group-hover:text-[var(--color-primary)] transition-colors">
                      {session.resumeData.personalInfo.fullName || 'Untitled Resume'}
                    </div>
                    <div className="text-[10px] text-[var(--muted)] font-medium uppercase tracking-wider">
                      {new Date(session.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-sm font-black">{session.score}</div>
              </div>
            )) : (
              <div className="text-center py-8">
                <Clock className="mx-auto text-[var(--muted)] mb-2 opacity-20" size={32} />
                <p className="text-xs text-[var(--muted)] font-medium">No recent activity</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/cover-letter" className="group bg-gradient-to-br from-indigo-500 to-purple-600 p-8 rounded-[var(--radius-2xl)] text-white shadow-xl hover:shadow-indigo-500/20 transition-all overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
            <Sparkles size={120} />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">AI Cover Letter</h3>
            <p className="text-indigo-100 mb-6 max-w-xs">Generate personalized cover letters tailored to any job description in seconds.</p>
            <div className="flex items-center gap-2 font-bold text-sm">
              Try Now <ChevronRight size={16} />
            </div>
          </div>
        </Link>

        <Link to="/linkedin" className="group bg-[#0077B5] p-8 rounded-[var(--radius-2xl)] text-white shadow-xl hover:shadow-blue-500/20 transition-all overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
            <Linkedin size={120} />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">LinkedIn Optimizer</h3>
            <p className="text-blue-100 mb-6 max-w-xs">Optimize your profile headline, about section, and experience for maximum visibility.</p>
            <div className="flex items-center gap-2 font-bold text-sm">
              Optimize Profile <ChevronRight size={16} />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
