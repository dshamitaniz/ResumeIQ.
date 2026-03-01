import { create } from 'zustand';

export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
  };
  experience: {
    company: string;
    title: string;
    duration: string;
    location: string;
    bullets: string[];
  }[];
  education: {
    school: string;
    degree: string;
    graduationDate: string;
  }[];
  skills: string[];
  projects: {
    name: string;
    description: string;
    link: string;
  }[];
}

export interface RoastData {
  overall_score: number;
  category_scores: {
    ats_readability: number;
    keyword_density: number;
    impact_level: number;
    formatting: number;
  };
  critical_errors: {
    id: string;
    type: string;
    severity: string;
    location: string;
    issue: string;
    suggestion: string;
    points_lost: number;
  }[];
  percentile: number;
  message: string;
}

export interface ResumeSession {
  id: string;
  timestamp: string;
  score: number;
  roastData: RoastData;
  resumeData: ResumeData;
  changesMade: {
    powerVerbsAdded: number;
    metricsAdded: number;
    errorsFixed: number;
  };
}

interface ResumeStore {
  resumeData: ResumeData | null;
  roastData: RoastData | null;
  sessions: ResumeSession[];
  setResumeData: (data: ResumeData) => void;
  setRoastData: (data: RoastData) => void;
  addSession: (session: ResumeSession) => void;
  updatePersonalInfo: (field: string, value: string) => void;
  updateExperience: (index: number, field: string, value: string | string[]) => void;
  updateEducation: (index: number, field: string, value: string) => void;
  updateSkills: (skills: string[]) => void;
  applyRewrite: (type: string, index: number, field: string, newValue: string) => void;
}

export const useResumeStore = create<ResumeStore>((set) => ({
  resumeData: null,
  roastData: null,
  sessions: [],
  setResumeData: (data) => set({ resumeData: data }),
  setRoastData: (data) => set({ roastData: data }),
  addSession: (session) => set((state) => ({ sessions: [session, ...state.sessions] })),
  updatePersonalInfo: (field, value) => set((state) => ({
    resumeData: state.resumeData ? {
      ...state.resumeData,
      personalInfo: {
        ...state.resumeData.personalInfo,
        [field]: value
      }
    } : null
  })),
  updateExperience: (index, field, value) => set((state) => {
    if (!state.resumeData) return state;
    const newExperience = [...state.resumeData.experience];
    newExperience[index] = { ...newExperience[index], [field]: value };
    return { resumeData: { ...state.resumeData, experience: newExperience } };
  }),
  updateEducation: (index, field, value) => set((state) => {
    if (!state.resumeData) return state;
    const newEducation = [...state.resumeData.education];
    newEducation[index] = { ...newEducation[index], [field]: value };
    return { resumeData: { ...state.resumeData, education: newEducation } };
  }),
  updateSkills: (skills) => set((state) => ({
    resumeData: state.resumeData ? {
      ...state.resumeData,
      skills
    } : null
  })),
  applyRewrite: (type, index, field, newValue) => set((state) => {
    if (!state.resumeData) return state;
    if (type === 'experience') {
      const newExperience = [...state.resumeData.experience];
      if (field === 'bullets') {
        // For simplicity, assume newValue is a single bullet or we replace all
        // In a real app we'd target a specific bullet index
      } else {
        newExperience[index] = { ...newExperience[index], [field]: newValue };
      }
      return { resumeData: { ...state.resumeData, experience: newExperience } };
    }
    return state;
  }),
}));
