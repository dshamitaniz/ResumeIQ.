import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import RoastResults from "./pages/RoastResults";
import QuickFixes from "./pages/QuickFixes";
import SuccessState from "./pages/SuccessState";
import ResumeBuilder from "./pages/ResumeBuilder";
import GapAnalysis from "./pages/GapAnalysis";
import CoverLetter from "./pages/CoverLetter";
import LinkedInOptimizer from "./pages/LinkedInOptimizer";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="roast" element={<RoastResults />} />
          <Route path="fixes" element={<QuickFixes />} />
          <Route path="success" element={<SuccessState />} />
          <Route path="builder" element={<ResumeBuilder />} />
          <Route path="gap-analysis" element={<GapAnalysis />} />
          <Route path="cover-letter" element={<CoverLetter />} />
          <Route path="linkedin" element={<LinkedInOptimizer />} />
          <Route
            path="analytics"
            element={
              <div className="p-8 text-center text-2xl font-bold">
                Analytics (Coming Soon)
              </div>
            }
          />
          <Route
            path="resumes"
            element={
              <div className="p-8 text-center text-2xl font-bold">
                My Resumes (Coming Soon)
              </div>
            }
          />
          <Route
            path="profile"
            element={
              <div className="p-8 text-center text-2xl font-bold">
                User Profile (Coming Soon)
              </div>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}
