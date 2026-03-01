import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  XCircle,
  FileWarning,
  ArrowRight,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useResumeStore } from "../store/useResumeStore";

const RoastResults = () => {
  const { resumeData, roastData, setRoastData } = useResumeStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!resumeData) {
      navigate('/builder');
      return;
    }

    if (!roastData && !isLoading) {
      const fetchRoast = async () => {
        setIsLoading(true);
        try {
          const response = await fetch('/api/resume/roast', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(resumeData),
          });

          if (!response.ok) {
            throw new Error('Failed to roast resume');
          }

          const data = await response.json();
          setRoastData(data);
        } catch (err: any) {
          setError(err.message || 'An error occurred during roast');
        } finally {
          setIsLoading(false);
        }
      };

      fetchRoast();
    }
  }, [resumeData, roastData, setRoastData, navigate]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-[var(--border)] border-t-[var(--color-error)] animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Zap size={32} className="text-[var(--color-error)] animate-pulse" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center">Roasting Your Resume...</h2>
        <p className="text-[var(--muted)] text-center max-w-md">Our AI is analyzing your resume like a brutally honest hiring manager. Brace yourself.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <AlertTriangle size={48} className="text-[var(--color-error)]" />
        <h2 className="text-2xl font-bold">Roast Failed</h2>
        <p className="text-[var(--muted)]">{error}</p>
        <button onClick={() => navigate('/builder')} className="bg-[var(--color-primary)] text-white px-6 py-2 rounded-full font-bold mt-4">
          Go Back
        </button>
      </div>
    );
  }

  if (!roastData) return null;

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'var(--color-success)';
    if (score >= 60) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

  const scoreColor = getScoreColor(roastData.overall_score);
  const strokeDashoffset = 251.2 - (251.2 * roastData.overall_score) / 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 pb-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Resume Roast Results</h1>
          <p className="text-[var(--muted)] max-w-2xl">{roastData.message}</p>
        </div>
        <Link
          to="/fixes"
          className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-600 transition-colors flex items-center gap-2 shadow-lg shadow-blue-500/30 shrink-0"
        >
          Auto-Fix Resume <Zap size={18} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Overall Score */}
        <div className="bg-[var(--surface)] rounded-[var(--radius-xl)] p-8 shadow-sm border relative overflow-hidden" style={{ borderColor: `${scoreColor}30` }}>
          <div className="absolute top-0 left-0 w-full h-2" style={{ background: `linear-gradient(to right, ${scoreColor}, ${scoreColor}80)` }}></div>
          <h3 className="text-lg font-semibold text-[var(--muted)] mb-6 text-center">
            OVERALL SCORE
          </h3>
          <div className="flex justify-center mb-4">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg
                className="w-full h-full transform -rotate-90"
                viewBox="0 0 100 100"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="var(--border)"
                  strokeWidth="12"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke={scoreColor}
                  strokeWidth="12"
                  strokeDasharray="251.2"
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 251.2 }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-5xl font-black" style={{ color: scoreColor }}>
                  {roastData.overall_score}
                </span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold" style={{ backgroundColor: `${scoreColor}20`, color: scoreColor }}>
              {roastData.overall_score < 60 ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />} 
              {roastData.overall_score < 60 ? 'High Severity' : roastData.overall_score < 80 ? 'Needs Work' : 'Good Standing'}
            </span>
          </div>
        </div>

        {/* Category Scores */}
        <div className="col-span-1 md:col-span-2 bg-[var(--surface)] rounded-[var(--radius-xl)] p-8 shadow-sm border border-[var(--border)]">
           <h3 className="text-xl font-bold mb-6">Category Breakdown</h3>
           <div className="space-y-6">
             {Object.entries(roastData.category_scores).map(([key, score]) => (
               <div key={key}>
                 <div className="flex justify-between text-sm mb-2">
                   <span className="font-bold uppercase tracking-wider text-[var(--muted)]">{key.replace('_', ' ')}</span>
                   <span className="font-bold" style={{ color: getScoreColor(score as number) }}>{score}/100</span>
                 </div>
                 <div className="h-3 w-full bg-[var(--background)] rounded-full overflow-hidden">
                   <motion.div 
                     className="h-full rounded-full" 
                     style={{ backgroundColor: getScoreColor(score as number) }}
                     initial={{ width: 0 }}
                     animate={{ width: `${score}%` }}
                     transition={{ duration: 1, delay: 0.5 }}
                   />
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Error Log */}
      <div className="bg-[var(--surface)] rounded-[var(--radius-xl)] p-8 shadow-sm border border-[var(--border)]">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold">Error Log</h2>
          <span className="bg-red-100 dark:bg-red-900/30 text-[var(--color-error)] px-3 py-1 rounded-full text-sm font-bold">
            {roastData.critical_errors.length} Issues Found
          </span>
        </div>
        
        <div className="space-y-6">
          {roastData.critical_errors.map((error, idx) => (
            <div
              key={idx}
              className="flex gap-4 p-5 rounded-xl border border-[var(--border)] bg-[var(--background)]"
            >
              <div className="shrink-0 mt-1">
                {error.severity === "critical" ? (
                  <XCircle className="text-[var(--color-error)]" size={24} />
                ) : (
                  <AlertTriangle
                    className="text-[var(--color-warning)]"
                    size={24}
                  />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-lg font-bold">{error.type.replace('_', ' ')}</h4>
                  <span className="text-sm font-bold text-[var(--color-error)]">-{error.points_lost} pts</span>
                </div>
                <p className="text-sm font-semibold text-[var(--color-primary)] mb-2">Location: {error.location}</p>
                <p className="text-[var(--muted)] mb-4">{error.issue}</p>
                
                {error.suggestion && (
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 flex gap-2 items-start">
                    <CheckCircle2
                      className="text-[var(--color-success)] shrink-0 mt-0.5"
                      size={16}
                    />
                    <p className="text-sm text-green-800 dark:text-green-200 font-medium">
                      {error.suggestion}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default RoastResults;
