import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Copy, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';

const CoverLetter = () => {
  const { resumeData } = useResumeStore();
  const [jobDescription, setJobDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [options, setOptions] = useState<any[]>([]);
  const [selectedOption, setSelectedOption] = useState<number>(0);

  const handleGenerate = async () => {
    if (!jobDescription || !resumeData) return;
    setIsGenerating(true);
    try {
      const response = await fetch('/api/cover-letter/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData, jobDescription }),
      });
      const data = await response.json();
      setOptions(data.options);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (options[selectedOption]) {
      navigator.clipboard.writeText(options[selectedOption].content);
      alert('Copied to clipboard!');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8 pb-20"
    >
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black tracking-tight">AI Cover Letter Generator</h1>
        <p className="text-[var(--muted)] text-lg max-w-2xl mx-auto">
          Tailor your cover letter to any job description in seconds using your resume data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[var(--surface)] rounded-[var(--radius-2xl)] p-8 shadow-xl border border-[var(--border)] h-fit sticky top-24">
          <div className="space-y-4">
            <label className="block text-sm font-bold uppercase tracking-wider text-[var(--muted)]">
              Job Description
            </label>
            <textarea 
              className="w-full h-64 p-6 rounded-[var(--radius-xl)] bg-[var(--background)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--color-primary)] transition-all resize-none font-sans text-sm leading-relaxed"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !jobDescription}
              className="w-full bg-[var(--color-primary)] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
              {isGenerating ? 'Generating Options...' : 'Generate Cover Letter'}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {options.length > 0 ? (
            <>
              <div className="flex gap-2 p-1 bg-[var(--surface)] rounded-full border border-[var(--border)] shadow-sm">
                {options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedOption(i)}
                    className={`flex-1 py-3 rounded-full text-sm font-bold transition-all ${
                      selectedOption === i 
                        ? 'bg-[var(--color-primary)] text-white shadow-md' 
                        : 'text-[var(--muted)] hover:bg-[var(--background)]'
                    }`}
                  >
                    {opt.tone}
                  </button>
                ))}
              </div>

              <motion.div 
                key={selectedOption}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[var(--surface)] rounded-[var(--radius-2xl)] p-10 shadow-xl border border-[var(--border)] relative"
              >
                <div className="absolute top-6 right-6 flex gap-2">
                  <button 
                    onClick={handleCopy}
                    className="p-2 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--surface)] transition-colors text-[var(--muted)] hover:text-[var(--color-primary)]"
                    title="Copy to clipboard"
                  >
                    <Copy size={18} />
                  </button>
                  <button 
                    className="p-2 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--surface)] transition-colors text-[var(--muted)] hover:text-[var(--color-primary)]"
                    title="Download as PDF"
                  >
                    <Download size={18} />
                  </button>
                </div>
                <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap font-sans text-sm leading-relaxed text-[var(--foreground)]">
                  {options[selectedOption].content}
                </div>
              </motion.div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-[var(--surface)] rounded-[var(--radius-2xl)] border border-dashed border-[var(--border)]">
              <div className="w-20 h-20 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--muted)] mb-6">
                <FileText size={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">No Cover Letter Generated</h3>
              <p className="text-[var(--muted)]">Paste a job description and click generate to see AI-powered options.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default CoverLetter;
