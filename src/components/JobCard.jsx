import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, Bookmark, BookmarkCheck, ExternalLink, Sparkles } from "lucide-react";
import { PLATFORM_COLORS } from "./Navbar";
import axios from "axios";

function daysAgo(dateStr) {
  if (!dateStr) return null;
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (diff === 0) return { label: "Today", color: "text-green-600" };
  if (diff <= 3) return { label: `${diff}d ago`, color: "text-green-500" };
  return { label: `${diff}d ago`, color: "text-gray-400" };
}

export default function JobCard({ job, matchScore, index }) {
  const [saved, setSaved] = useState(false);
  const [summary, setSummary] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);
  const platform = PLATFORM_COLORS[job.platform] || { bg: "bg-gray-100", text: "text-gray-600", label: job.platform };
  const posted = daysAgo(job.postedAt);

  async function handleSave() {
    try { await axios.post("/api/saved", { job }); } catch {}
    setSaved(true);
  }

  async function handleSummary() {
    if (summary) { setSummary(""); return; }
    setLoadingSummary(true);
    try {
      const res = await axios.post("/api/ai/summary", { description: job.description });
      setSummary(res.data.summary);
    } catch { setSummary("Could not load summary."); }
    setLoadingSummary(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-blue-200 transition-all duration-200 group"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <Link to={`/job/${encodeURIComponent(job.id)}`} state={{ job }}>
            <h3 className="font-semibold text-gray-800 text-base group-hover:text-blue-700 transition-colors truncate">
              {job.title}
            </h3>
          </Link>
          <p className="text-sm text-gray-600 mt-0.5">{job.company}</p>
        </div>
        {matchScore && (
          <span className={`shrink-0 text-xs font-bold px-2 py-1 rounded-full
            ${matchScore >= 75 ? "bg-green-100 text-green-700" : matchScore >= 50 ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-600"}`}>
            {matchScore}% match
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-gray-500">
        {job.location && <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>}
        {posted && <span className={`flex items-center gap-1 ${posted.color}`}><Clock size={12} />{posted.label}</span>}
        {job.salary && <span className="text-gray-600 font-medium">{job.salary}</span>}
      </div>

      {job.description && (
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">{job.description}</p>
      )}

      {summary && (
        <div className="mt-3 bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
          <p className="font-semibold text-xs text-blue-600 mb-1">✦ AI Summary</p>
          <p className="whitespace-pre-line">{summary}</p>
        </div>
      )}

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${platform.bg} ${platform.text}`}>
          {platform.label}
        </span>
        <div className="flex items-center gap-2">
          <button onClick={handleSummary}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-700 px-2 py-1.5 rounded-md hover:bg-gray-50 transition-colors">
            <Sparkles size={12} />
            {loadingSummary ? "..." : summary ? "Hide" : "AI Summary"}
          </button>
          <button onClick={handleSave}
            className={`p-1.5 rounded-md transition-colors ${saved ? "text-blue-700" : "text-gray-400 hover:text-blue-700 hover:bg-gray-50"}`}>
            {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          </button>
          <a href={job.applyUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1 bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-blue-900 transition-colors">
            Apply <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}