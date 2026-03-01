import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Copy, CheckCircle2, Loader2, Sparkles, User, Briefcase, Layout } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';

const LinkedInOptimizer = () => {
  const { resumeData } = useResumeStore();
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'headline' | 'about' | 'experience'>('headline');

  const handleOptimize = async () => {
    if (!resumeData) return;
    setIsOptimizing(true);
    try {
      const response = await fetch('/api/linkedin/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData }),
      });
      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsOptimizing(false);
    }
  };

  useEffect(() => {
    if (resumeData && !results) {
      handleOptimize();
    }
  }, [resumeData]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  if (!resumeData) return <div className="p-12 text-center">Please upload your resume first.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8 pb-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
            <Linkedin className="text-[#0077B5]" size={40} />
            LinkedIn Optimizer
          </h1>
          <p className="text-[var(--muted)] text-lg">
            Auto-generate high-impact profile sections based on your resume.
          </p>
        </div>
        <button 
          onClick={handleOptimize}
          disabled={isOptimizing}
          className="bg-[var(--color-primary)] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 shadow-lg"
        >
          {isOptimizing ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
          {isOptimizing ? 'Optimizing Profile...' : 'Regenerate Profile'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
          {[
            { id: 'headline', label: 'Headline', icon: Layout },
            { id: 'about', label: 'About Section', icon: User },
            { id: 'experience', label: 'Experience', icon: Briefcase },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-xl font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-[var(--color-primary)] text-white shadow-md' 
                  : 'text-[var(--muted)] hover:bg-[var(--surface)]'
              }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          {isOptimizing ? (
            <div className="bg-[var(--surface)] rounded-[var(--radius-2xl)] p-20 flex flex-col items-center justify-center text-center border border-[var(--border)]">
              <Loader2 className="animate-spin text-[var(--color-primary)] mb-6" size={48} />
              <h3 className="text-2xl font-bold mb-2">Analyzing Your Career Path</h3>
              <p className="text-[var(--muted)]">Crafting the perfect LinkedIn profile for your industry...</p>
            </div>
          ) : results ? (
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[var(--surface)] rounded-[var(--radius-2xl)] p-10 shadow-xl border border-[var(--border)]"
            >
              {activeTab === 'headline' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold mb-6">Optimized Headlines</h2>
                  <div className="space-y-4">
                    {results.headlines.map((headline: string, i: number) => (
                      <div key={i} className="group p-6 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--color-primary)] transition-all relative">
                        <p className="text-lg font-medium pr-12">{headline}</p>
                        <button 
                          onClick={() => handleCopy(headline)}
                          className="absolute top-6 right-6 p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] opacity-0 group-hover:opacity-100 transition-all text-[var(--muted)] hover:text-[var(--color-primary)]"
                        >
                          <Copy size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'about' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">About Section</h2>
                    <button 
                      onClick={() => handleCopy(results.about)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-sm font-bold hover:text-[var(--color-primary)] transition-all"
                    >
                      <Copy size={16} /> Copy All
                    </button>
                  </div>
                  <div className="p-8 rounded-xl bg-[var(--background)] border border-[var(--border)] font-sans text-sm leading-relaxed whitespace-pre-wrap text-[var(--foreground)]">
                    {results.about}
                  </div>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-8">
                  <h2 className="text-2xl font-bold mb-6">Experience Summaries</h2>
                  {results.experience_summaries.map((exp: any, i: number) => (
                    <div key={i} className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold text-[var(--color-primary)]">{exp.company}</h3>
                        <button 
                          onClick={() => handleCopy(exp.optimized_summary)}
                          className="p-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--color-primary)] transition-all"
                        >
                          <Copy size={16} />
                        </button>
                      </div>
                      <div className="p-6 rounded-xl bg-[var(--background)] border border-[var(--border)] font-sans text-sm leading-relaxed text-[var(--foreground)]">
                        {exp.optimized_summary}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <div className="bg-[var(--surface)] rounded-[var(--radius-2xl)] p-20 flex flex-col items-center justify-center text-center border border-[var(--border)]">
              <Linkedin className="text-[var(--muted)] mb-6 opacity-20" size={80} />
              <h3 className="text-2xl font-bold mb-2">Ready to Optimize?</h3>
              <p className="text-[var(--muted)]">Click the button above to generate LinkedIn profile content.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default LinkedInOptimizer;
