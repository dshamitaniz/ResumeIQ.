import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, CheckCircle2, AlertTriangle, XCircle, Loader2, Sparkles, Target } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';

const GapAnalysis = () => {
  const { resumeData } = useResumeStore();
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!jobDescription || !resumeData) return;
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/resume/gap-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData, jobDescription }),
      });
      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8 pb-20"
    >
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black tracking-tight">Semantic Gap Analysis</h1>
        <p className="text-[var(--muted)] text-lg max-w-2xl mx-auto">
          Paste a job description to see exactly what's missing from your resume and how to fix it.
        </p>
      </div>

      <div className="bg-[var(--surface)] rounded-[var(--radius-2xl)] p-8 shadow-xl border border-[var(--border)]">
        <div className="space-y-4">
          <label className="block text-sm font-bold uppercase tracking-wider text-[var(--muted)]">
            Job Description / Requirements
          </label>
          <textarea 
            className="w-full h-64 p-6 rounded-[var(--radius-xl)] bg-[var(--background)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--color-primary)] transition-all resize-none font-sans text-sm leading-relaxed"
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing || !jobDescription}
            className="w-full bg-[var(--color-primary)] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50"
          >
            {isAnalyzing ? <Loader2 className="animate-spin" /> : <Target size={20} />}
            {isAnalyzing ? 'Analyzing Semantic Gaps...' : 'Analyze Match Score'}
          </button>
        </div>
      </div>

      {results && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[var(--surface)] p-6 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm text-center">
              <span className="text-sm font-bold text-[var(--muted)] uppercase">Match Score</span>
              <div className="text-4xl font-black text-[var(--color-primary)] mt-2">{results.match_score}%</div>
            </div>
            <div className="md:col-span-2 bg-[var(--surface)] p-6 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm flex items-center">
              <p className="text-[var(--muted)] font-medium italic">"{results.summary}"</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Sparkles className="text-[var(--color-primary)]" />
              Required Skills Analysis
            </h2>
            
            <div className="grid grid-cols-1 gap-4">
              {results.analysis.map((item: any, i: number) => (
                <div key={i} className="bg-[var(--surface)] p-6 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`mt-1 ${
                      item.status === 'present' ? 'text-[var(--color-success)]' : 
                      item.status === 'weak' ? 'text-[var(--color-warning)]' : 'text-[var(--color-error)]'
                    }`}>
                      {item.status === 'present' ? <CheckCircle2 /> : 
                       item.status === 'weak' ? <AlertTriangle /> : <XCircle />}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{item.skill}</h3>
                      <p className="text-sm text-[var(--muted)]">{item.recommendation}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                      item.status === 'present' ? 'bg-green-100 text-green-700' : 
                      item.status === 'weak' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                    {item.impact_on_score > 0 && (
                      <span className="text-sm font-bold text-[var(--color-primary)]">+{item.impact_on_score}% Match</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default GapAnalysis;
