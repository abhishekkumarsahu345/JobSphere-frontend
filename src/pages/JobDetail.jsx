import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Sparkles, FileText, Lightbulb, MessageSquare } from "lucide-react";
import axios from "axios";
import { PLATFORM_COLORS } from "../components/Navbar";

function AISection({ icon, title, color, endpoint, payload }) {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    if (!open && !result) {
      setLoading(true);
      try {
        const res = await axios.post(endpoint, payload);
        setResult(Object.values(res.data)[0]);
      } catch { setResult("Failed. Try again."); }
      setLoading(false);
    }
    setOpen(!open);
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <button onClick={generate} className="w-full flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition-colors text-left">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>{icon}</div>
        <span className="font-semibold text-gray-700 text-sm">{title}</span>
        <span className="ml-auto text-gray-400 text-xs">{open ? "▲ Hide" : "▼ Generate"}</span>
      </button>
      {open && (
        <div className="border-t border-gray-100 px-5 py-4">
          {loading ? (
            <div className="space-y-2">
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-4 w-5/6 rounded" />
              <div className="skeleton h-4 w-4/6 rounded" />
            </div>
          ) : (
            <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{result}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function JobDetail() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const job = state?.job;
  const skills = localStorage.getItem("userSkills") || "";

  if (!job) return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <p className="text-gray-500">Job not found. <button onClick={() => navigate("/")} className="text-blue-700 underline">Go back</button></p>
    </div>
  );

  const platform = PLATFORM_COLORS[job.platform] || { bg: "bg-gray-100", text: "text-gray-600", label: job.platform };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-700 mb-5 transition-colors">
          <ArrowLeft size={16} /> Back
        </button>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-800">{job.title}</h1>
              <p className="text-gray-600 font-medium mt-1">{job.company}</p>
              <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-500">
                {job.location && <span>📍 {job.location}</span>}
                {job.salary && <span>💰 {job.salary}</span>}
              </div>
            </div>
            <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${platform.bg} ${platform.text}`}>
              {platform.label}
            </span>
          </div>
          <a href={job.applyUrl} target="_blank" rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 bg-blue-700 text-white font-semibold py-3 rounded-xl hover:bg-blue-900 transition-colors text-sm w-full">
            Apply Now <ExternalLink size={14} />
          </a>
        </motion.div>

        {job.description && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
            <h2 className="font-semibold text-gray-800 mb-3">Job Description</h2>
            <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">{job.description}</p>
          </div>
        )}

        <div className="space-y-3">
          <h2 className="font-semibold text-gray-700 flex items-center gap-2">
            <Sparkles size={16} className="text-blue-700" /> AI Features
          </h2>
          <AISection icon={<Sparkles size={14} className="text-white" />} title="AI Job Summary" color="bg-blue-700"
            endpoint="/api/ai/summary" payload={{ description: job.description }} />
          <AISection icon={<FileText size={14} className="text-white" />} title="AI Cover Letter" color="bg-green-500"
            endpoint="/api/ai/cover-letter" payload={{ jobTitle: job.title, company: job.company, jobDescription: job.description, userSkills: skills }} />
          <AISection icon={<Lightbulb size={14} className="text-white" />} title="AI Resume Tips" color="bg-yellow-500"
            endpoint="/api/ai/resume-tips" payload={{ jobDescription: job.description }} />
          <AISection icon={<MessageSquare size={14} className="text-white" />} title="AI Interview Prep" color="bg-purple-500"
            endpoint="/api/ai/interview-prep" payload={{ jobTitle: job.title, jobDescription: job.description }} />
        </div>
      </div>
    </div>
  );
}