import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  FileText, 
  Plus, 
  Trash2, 
  ChevronRight, 
  CheckCircle2, 
  Loader2, 
  User, 
  Briefcase, 
  GraduationCap, 
  Code,
  Layout,
  Download,
  Eye,
  Zap
} from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';
import { useNavigate } from 'react-router-dom';

const ResumeBuilder = () => {
  const { resumeData, setResumeData, updatePersonalInfo, updateExperience, updateEducation, updateSkills } = useResumeStore();
  const [isUploading, setIsUploading] = useState(false);
  const [activeSection, setActiveSection] = useState<'personal' | 'experience' | 'education' | 'skills'>('personal');
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await fetch('/api/resume/parse', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResumeData(data);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const sections = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Code },
  ];

  if (!resumeData && !isUploading) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[var(--surface)] rounded-[var(--radius-2xl)] p-12 text-center border-2 border-dashed border-[var(--border)] shadow-xl"
        >
          <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-8 text-[var(--color-primary)]">
            <Upload size={48} />
          </div>
          <h1 className="text-4xl font-black mb-4">Upload Your Resume</h1>
          <p className="text-[var(--muted)] text-lg mb-10 max-w-lg mx-auto">
            Our AI will parse your resume into a structured format. You can edit it before roasting.
          </p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            className="hidden" 
            accept=".pdf,.docx,.txt"
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-[var(--color-primary)] text-white px-12 py-5 rounded-2xl font-bold text-xl hover:opacity-90 transition-all shadow-lg shadow-blue-500/20"
          >
            Select File
          </button>
          <p className="mt-6 text-sm text-[var(--muted)]">Supports PDF, DOCX, and TXT (Max 10MB)</p>
        </motion.div>
      </div>
    );
  }

  if (isUploading) {
    return (
      <div className="max-w-4xl mx-auto py-40 text-center">
        <Loader2 className="animate-spin text-[var(--color-primary)] mx-auto mb-8" size={64} />
        <h2 className="text-3xl font-black mb-4">Parsing Your Resume...</h2>
        <p className="text-[var(--muted)] text-lg">Our AI is extracting your experience and skills.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20">
      {/* Sidebar Navigation */}
      <div className="lg:col-span-3 space-y-2">
        <div className="bg-[var(--surface)] rounded-[var(--radius-xl)] p-4 border border-[var(--border)] shadow-sm">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all mb-1 ${
                activeSection === section.id 
                  ? 'bg-[var(--color-primary)] text-white shadow-md' 
                  : 'text-[var(--muted)] hover:bg-[var(--background)]'
              }`}
            >
              <section.icon size={18} />
              {section.label}
            </button>
          ))}
        </div>
        
        <button 
          onClick={() => navigate('/roast')}
          className="w-full bg-[var(--foreground)] text-[var(--background)] py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg"
        >
          <Zap size={20} /> Continue to Roast
        </button>

        <button 
          onClick={() => setShowPreview(!showPreview)}
          className="w-full bg-[var(--surface)] text-[var(--foreground)] py-4 rounded-xl font-bold border border-[var(--border)] flex items-center justify-center gap-2 hover:bg-[var(--background)] transition-all lg:hidden"
        >
          <Eye size={20} /> {showPreview ? 'Hide Preview' : 'Show Preview'}
        </button>
      </div>

      {/* Editor Content */}
      <div className={`lg:col-span-5 space-y-6 ${showPreview ? 'hidden lg:block' : 'block'}`}>
        <AnimatePresence mode="wait">
          {activeSection === 'personal' && (
            <motion.div 
              key="personal"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-[var(--surface)] p-8 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm space-y-6"
            >
              <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2 block">Full Name</label>
                  <input 
                    className="w-full p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                    value={resumeData?.personalInfo.fullName || ''}
                    onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2 block">Email</label>
                    <input 
                      className="w-full p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                      value={resumeData?.personalInfo.email || ''}
                      onChange={(e) => updatePersonalInfo('email', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2 block">Phone</label>
                    <input 
                      className="w-full p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                      value={resumeData?.personalInfo.phone || ''}
                      onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2 block">Location</label>
                  <input 
                    className="w-full p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                    value={resumeData?.personalInfo.location || ''}
                    onChange={(e) => updatePersonalInfo('location', e.target.value)}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'experience' && (
            <motion.div 
              key="experience"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              {resumeData?.experience.map((exp, i) => (
                <div key={i} className="bg-[var(--surface)] p-8 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm relative group">
                  <button className="absolute top-4 right-4 p-2 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 size={18} />
                  </button>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2 block">Company</label>
                      <input 
                        className="w-full p-3 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                        value={exp.company}
                        onChange={(e) => updateExperience(i, 'company', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2 block">Title</label>
                      <input 
                        className="w-full p-3 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                        value={exp.title}
                        onChange={(e) => updateExperience(i, 'title', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2 block">Duration</label>
                      <input 
                        className="w-full p-3 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                        value={exp.duration}
                        onChange={(e) => updateExperience(i, 'duration', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2 block">Location</label>
                      <input 
                        className="w-full p-3 rounded-lg bg-[var(--background)] border border-[var(--border)]"
                        value={exp.location}
                        onChange={(e) => updateExperience(i, 'location', e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2 block">Bullet Points</label>
                    <div className="space-y-2">
                      {exp.bullets.map((bullet, bi) => (
                        <textarea 
                          key={bi}
                          className="w-full p-3 rounded-lg bg-[var(--background)] border border-[var(--border)] text-sm resize-none"
                          rows={2}
                          value={bullet}
                          onChange={(e) => {
                            const newBullets = [...exp.bullets];
                            newBullets[bi] = e.target.value;
                            updateExperience(i, 'bullets', newBullets);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              <button className="w-full py-4 rounded-xl border-2 border-dashed border-[var(--border)] text-[var(--muted)] font-bold hover:bg-[var(--surface)] transition-all flex items-center justify-center gap-2">
                <Plus size={20} /> Add Experience
              </button>
            </motion.div>
          )}

          {activeSection === 'skills' && (
            <motion.div 
              key="skills"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-[var(--surface)] p-8 rounded-[var(--radius-xl)] border border-[var(--border)] shadow-sm"
            >
              <h2 className="text-2xl font-bold mb-6">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {resumeData?.skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[var(--background)] border border-[var(--border)] px-3 py-1.5 rounded-lg">
                    <span className="text-sm font-medium">{skill}</span>
                    <button 
                      onClick={() => {
                        const newSkills = resumeData.skills.filter((_, si) => si !== i);
                        updateSkills(newSkills);
                      }}
                      className="text-[var(--muted)] hover:text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <input 
                  className="bg-transparent border-none focus:ring-0 text-sm p-1.5 min-w-[120px]"
                  placeholder="Add skill..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const val = e.currentTarget.value.trim();
                      if (val && resumeData) {
                        updateSkills([...resumeData.skills, val]);
                        e.currentTarget.value = '';
                      }
                    }
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Live Preview */}
      <div className={`lg:col-span-4 ${showPreview ? 'block' : 'hidden lg:block'}`}>
        <div className="bg-white dark:bg-slate-900 rounded-[var(--radius-xl)] shadow-2xl border border-[var(--border)] overflow-hidden sticky top-24 max-h-[calc(100vh-120px)] flex flex-col">
          <div className="bg-[var(--background)] p-4 border-bottom border-[var(--border)] flex justify-between items-center">
            <span className="text-xs font-black uppercase tracking-widest text-[var(--muted)]">Live Preview</span>
            <button className="text-[var(--color-primary)]">
              <Download size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-8 font-sans text-slate-800 dark:text-slate-200">
            {/* Minimal Template Preview */}
            <div className="space-y-6">
              <div className="text-center border-b pb-6">
                <h1 className="text-3xl font-bold tracking-tight uppercase">{resumeData?.personalInfo.fullName}</h1>
                <div className="text-sm text-slate-500 mt-2 flex flex-wrap justify-center gap-x-4">
                  <span>{resumeData?.personalInfo.email}</span>
                  <span>{resumeData?.personalInfo.phone}</span>
                  <span>{resumeData?.personalInfo.location}</span>
                </div>
              </div>

              <section>
                <h2 className="text-sm font-black uppercase tracking-widest text-blue-600 mb-4 border-b pb-1">Experience</h2>
                <div className="space-y-6">
                  {resumeData?.experience.map((exp, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-bold text-lg">{exp.company}</h3>
                        <span className="text-sm text-slate-500 italic">{exp.duration}</span>
                      </div>
                      <div className="flex justify-between items-baseline mb-2">
                        <span className="font-medium text-slate-700 dark:text-slate-300">{exp.title}</span>
                        <span className="text-xs text-slate-400">{exp.location}</span>
                      </div>
                      <ul className="list-disc list-outside ml-4 space-y-1">
                        {exp.bullets.map((bullet, bi) => (
                          <li key={bi} className="text-sm leading-relaxed">{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-sm font-black uppercase tracking-widest text-blue-600 mb-4 border-b pb-1">Skills</h2>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {resumeData?.skills.map((skill, i) => (
                    <span key={i} className="text-sm font-medium">• {skill}</span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
