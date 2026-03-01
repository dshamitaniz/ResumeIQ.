import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, CheckCircle2, ArrowRight, Sparkles, Lock, Edit3, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useResumeStore } from '../store/useResumeStore';

const QuickFixes = () => {
  const { resumeData, roastData, applyRewrite } = useResumeStore();
  const [rewritingId, setRewritingId] = useState<string | null>(null);
  const [rewrites, setRewrites] = useState<Record<string, any>>({});

  const handleRewrite = async (error: any) => {
    setRewritingId(error.id);
    try {
      const response = await fetch('/api/resume/rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData: resumeData,
          errorId: error.id,
          type: error.type
        }),
      });
      const data = await response.json();
      setRewrites(prev => ({ ...prev, [error.id]: data }));
    } catch (err) {
      console.error(err);
    } finally {
      setRewritingId(null);
    }
  };

  const handleApply = (errorId: string) => {
    const rewrite = rewrites[errorId];
    if (!rewrite) return;
    
    // Simple logic for demo: update first experience title
    applyRewrite('experience', 0, 'title', rewrite.optimized);
    
    // Remove from list
    setRewrites(prev => {
      const next = { ...prev };
      delete next[errorId];
      return next;
    });
  };

  if (!roastData) return <div className="p-12 text-center">Please roast your resume first.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 pb-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Quick Fixes</h1>
          <p className="text-[var(--muted)]">Transform weak content into high-impact achievements.</p>
        </div>
        <div className="flex items-center gap-4 bg-[var(--surface)] px-6 py-3 rounded-full border border-[var(--border)] shadow-sm">
          <span className="font-semibold text-[var(--muted)]">Current Score:</span>
          <span className="text-2xl font-black text-[var(--color-primary)]">{roastData.overall_score}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {roastData.critical_errors.map((error) => (
            <div key={error.id} className="bg-[var(--surface)] rounded-[var(--radius-xl)] p-8 shadow-sm border border-[var(--border)]">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <Sparkles className="text-[var(--color-primary)]" size={24} />
                  <h2 className="text-xl font-bold">{error.type.replace('_', ' ')}</h2>
                </div>
                <span className="text-sm font-bold text-[var(--color-error)]">-{error.points_lost} pts</span>
              </div>

              {rewrites[error.id] ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-5 border border-red-100 dark:border-red-900/30">
                    <h3 className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-3">Original</h3>
                    <p className="text-[var(--muted)] text-sm leading-relaxed line-through">
                      {rewrites[error.id].original || error.issue}
                    </p>
                  </div>
                  
                  <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-5 border border-green-100 dark:border-green-900/30 relative">
                    <div className="absolute -top-3 -right-3 bg-[var(--color-success)] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      +{rewrites[error.id].points_gained || 8} pts
                    </div>
                    <h3 className="text-sm font-bold text-green-600 dark:text-green-400 uppercase tracking-wider mb-3">Optimized</h3>
                    <p className="text-[var(--foreground)] text-sm leading-relaxed font-medium">
                      {rewrites[error.id].optimized}
                    </p>
                    <button 
                      onClick={() => handleApply(error.id)}
                      className="mt-4 w-full bg-[var(--color-success)] text-white py-2 rounded-lg font-semibold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 size={18} /> Apply Fix
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-[var(--muted)]">{error.issue}</p>
                  <button 
                    onClick={() => handleRewrite(error)}
                    disabled={rewritingId === error.id}
                    className="w-full py-3 rounded-xl border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold hover:bg-[var(--color-primary)] hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    {rewritingId === error.id ? <Loader2 className="animate-spin" size={20} /> : <Zap size={20} />}
                    Generate AI Rewrite
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-[var(--surface)] rounded-[var(--radius-xl)] p-8 shadow-sm border border-[var(--border)] sticky top-24">
            <h3 className="text-2xl font-bold mb-6">Optimization Progress</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold">Score Goal: 85+</span>
                  <span className="font-bold">{roastData.overall_score}/100</span>
                </div>
                <div className="h-4 w-full bg-[var(--background)] rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[var(--color-primary)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${roastData.overall_score}%` }}
                  />
                </div>
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
                  🎯 You're {85 - roastData.overall_score} points away from elite status (85+)
                </p>
              </div>

              <button className="w-full bg-[var(--foreground)] text-[var(--background)] py-4 rounded-xl font-bold hover:opacity-90 transition-opacity shadow-md">
                Fix All Critical Errors
              </button>

              <div className="pt-6 border-t border-[var(--border)] text-center">
                <Link to="/success" className="text-[var(--color-primary)] font-semibold hover:underline flex items-center justify-center gap-2">
                  Skip to Final Result <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default QuickFixes;
