import { GoogleGenAI, Type } from "@google/genai";

// Initialize the Gemini API client
// Note: process.env.GEMINI_API_KEY is automatically injected by the platform
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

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

export const parseResume = async (file: File): Promise<ResumeData> => {
  const base64Data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(',')[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Data,
            mimeType: file.type,
          }
        },
        {
          text: 'Extract the following information from this resume: personal info, work experience, education, skills, projects, volunteer work, and languages. Return as structured JSON. If any section is missing, return an empty array or object for it. Map "name" to "fullName" and ensure "experience" items have a "location" field.'
        }
      ]
    },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          personalInfo: {
            type: Type.OBJECT,
            properties: {
              fullName: { type: Type.STRING },
              email: { type: Type.STRING },
              phone: { type: Type.STRING },
              location: { type: Type.STRING },
            }
          },
          experience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                company: { type: Type.STRING },
                title: { type: Type.STRING },
                duration: { type: Type.STRING },
                location: { type: Type.STRING },
                bullets: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          education: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                school: { type: Type.STRING },
                degree: { type: Type.STRING },
                graduationDate: { type: Type.STRING }
              }
            }
          },
          skills: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          projects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                link: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const roastResume = async (resumeData: ResumeData) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: `Analyze this resume like a hiring manager and give a brutally honest score (0-100) with specific, actionable issues identified. Check ATS readability, typos, weak action verbs, date consistency, keyword density, impact level, formatting, and quantified metrics.
    
    Resume Data:
    ${JSON.stringify(resumeData, null, 2)}`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overall_score: { type: Type.NUMBER },
          category_scores: {
            type: Type.OBJECT,
            properties: {
              ats_readability: { type: Type.NUMBER },
              keyword_density: { type: Type.NUMBER },
              impact_level: { type: Type.NUMBER },
              formatting: { type: Type.NUMBER }
            }
          },
          critical_errors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING },
                severity: { type: Type.STRING },
                location: { type: Type.STRING },
                issue: { type: Type.STRING },
                suggestion: { type: Type.STRING },
                points_lost: { type: Type.NUMBER }
              }
            }
          },
          percentile: { type: Type.NUMBER },
          message: { type: Type.STRING }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const rewriteResumeSection = async (resumeData: any, errorId: string, type: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: `You are an expert resume writer. Rewrite the following resume content to be more impactful, action-oriented, and ATS-friendly. Add quantified metrics where possible. Keep it concise (1-2 lines).
    
    Context: ${type}
    Content to rewrite: ${JSON.stringify(resumeData)}
    Specific Error to fix: ${errorId || 'General improvement'}`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          original: { type: Type.STRING },
          optimized: { type: Type.STRING },
          explanation: { type: Type.STRING },
          points_gained: { type: Type.NUMBER }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const performGapAnalysis = async (resumeData: ResumeData, jobDescription: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: `Compare this resume against the job description. Identify present skills, missing skills, and weak matches.
    
    Resume: ${JSON.stringify(resumeData)}
    Job Description: ${jobDescription}`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          match_score: { type: Type.NUMBER },
          analysis: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                skill: { type: Type.STRING },
                status: { type: Type.STRING }, // 'present', 'missing', 'weak'
                recommendation: { type: Type.STRING },
                impact_on_score: { type: Type.NUMBER }
              }
            }
          },
          summary: { type: Type.STRING }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateCoverLetter = async (resumeData: ResumeData, jobDescription: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: `Generate 3 cover letter options for this job based on the resume.
    Option A: Formal, traditional
    Option B: Modern, conversational
    Option C: Results-focused, data-heavy
    
    Resume: ${JSON.stringify(resumeData)}
    Job Description: ${jobDescription}`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          options: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                tone: { type: Type.STRING },
                content: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const optimizeLinkedIn = async (resumeData: ResumeData) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: `Generate optimized LinkedIn profile sections (headline, about, experience summaries) based on this resume.
    
    Resume: ${JSON.stringify(resumeData)}`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          headlines: { type: Type.ARRAY, items: { type: Type.STRING } },
          about: { type: Type.STRING },
          experience_summaries: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                company: { type: Type.STRING },
                optimized_summary: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};
