import express from 'express';
import multer from 'multer';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json({ limit: '10mb' }));

// Set up multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// API Route: Parse Resume
app.post('/api/resume/parse', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const mimeType = req.file.mimetype;
    const supportedMimeTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'text/plain'];
    
    if (!supportedMimeTypes.includes(mimeType)) {
      return res.status(400).json({ error: 'Unsupported format. Please upload PDF, TXT, or Image.' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: req.file.buffer.toString('base64'),
              mimeType: mimeType,
            }
          },
          {
            text: 'Extract the following information from this resume: personal info, work experience, education, skills, projects, volunteer work, and languages. Return as structured JSON. If any section is missing, return an empty array or object for it.'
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
                name: { type: Type.STRING },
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

    const parsedData = JSON.parse(response.text || '{}');
    res.json(parsedData);
  } catch (error) {
    console.error('Error parsing resume:', error);
    res.status(500).json({ error: 'Failed to parse resume' });
  }
});

// API Route: Roast Resume
app.post('/api/resume/roast', async (req, res) => {
  try {
    const resumeData = req.body;

    if (!resumeData) {
      return res.status(400).json({ error: 'No resume data provided' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: `Analyze this resume like a hiring manager and give a brutally honest score (0-100) with specific, actionable issues identified. Check ATS readability, typos, weak action verbs, date consistency, keyword density, bullet structure, and quantified metrics.
      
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

    const roastData = JSON.parse(response.text || '{}');
    res.json(roastData);
  } catch (error) {
    console.error('Error roasting resume:', error);
    res.status(500).json({ error: 'Failed to roast resume' });
  }
});

// API Route: Rewrite Resume Section
app.post('/api/resume/rewrite', async (req, res) => {
  try {
    const { resumeData, errorId, type } = req.body;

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

    const rewriteData = JSON.parse(response.text || '{}');
    res.json(rewriteData);
  } catch (error) {
    console.error('Error rewriting resume:', error);
    res.status(500).json({ error: 'Failed to rewrite resume' });
  }
});

// API Route: Semantic Gap Analysis
app.post('/api/resume/gap-analysis', async (req, res) => {
  try {
    const { resumeData, jobDescription } = req.body;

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

    const gapData = JSON.parse(response.text || '{}');
    res.json(gapData);
  } catch (error) {
    console.error('Error in gap analysis:', error);
    res.status(500).json({ error: 'Failed gap analysis' });
  }
});

// API Route: Cover Letter Generator
app.post('/api/cover-letter/generate', async (req, res) => {
  try {
    const { resumeData, jobDescription } = req.body;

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

    const coverLetterData = JSON.parse(response.text || '{}');
    res.json(coverLetterData);
  } catch (error) {
    console.error('Error generating cover letter:', error);
    res.status(500).json({ error: 'Failed to generate cover letter' });
  }
});

// API Route: LinkedIn Optimizer
app.post('/api/linkedin/optimize', async (req, res) => {
  try {
    const { resumeData } = req.body;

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

    const linkedinData = JSON.parse(response.text || '{}');
    res.json(linkedinData);
  } catch (error) {
    console.error('Error in LinkedIn optimization:', error);
    res.status(500).json({ error: 'Failed LinkedIn optimization' });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
