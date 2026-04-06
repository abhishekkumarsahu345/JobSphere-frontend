import { useState } from "react";
import { Search, MapPin, X } from "lucide-react";
import axios from "axios";
import JobCard from "../components/JobCard";
import SkeletonCard from "../components/SkeletonCard";

const QUICK = ["Frontend Developer","React Developer","Node.js","Python","UI/UX Designer","Data Analyst"];
const PLATFORMS = ["All","Adzuna","Remotive","Google Jobs","LinkedIn","Internshala"];
const PLAT_MAP = { adzuna:"Adzuna", remotive:"Remotive", serpapi:"Google Jobs", linkedin:"LinkedIn", internshala:"Internshala" };

export default function Home() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [activePlatform, setActivePlatform] = useState("All");
  const [days, setDays] = useState("");

  async function handleSearch(e, q) {
    e?.preventDefault();
    const searchQuery = q || query;
    if (!searchQuery.trim()) return;
    if (q) setQuery(q);
    setLoading(true); setSearched(true); setJobs([]);
    try {
      const res = await axios.get("/api/jobs", { params: { query: searchQuery, location, days } });
      setJobs(res.data.jobs || []);
    } catch { setJobs([]); }
    setLoading(false);
  }

  const filtered = activePlatform === "All" ? jobs : jobs.filter(j => PLAT_MAP[j.platform] === activePlatform);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-10">
          {!searched && (
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Find Your <span className="text-blue-700">Dream Job</span> with AI
              </h1>
              <p className="text-gray-500 text-sm">Search across 5 platforms simultaneously</p>
            </div>
          )}
          <form onSubmit={handleSearch} className="flex gap-2 flex-col sm:flex-row">
            <div className="flex-1 flex items-center bg-white border-2 border-gray-200 rounded-xl px-4 gap-2 focus-within:border-blue-700 transition-colors">
              <Search size={17} className="text-gray-400 shrink-0" />
              <input value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Job title, skills, company..."
                className="flex-1 py-3 outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent" />
              {query && <button type="button" onClick={() => setQuery("")}><X size={14} className="text-gray-400" /></button>}
            </div>
            <div className="flex items-center bg-white border-2 border-gray-200 rounded-xl px-4 gap-2 sm:w-52 focus-within:border-blue-700 transition-colors">
              <MapPin size={17} className="text-gray-400 shrink-0" />
              <input value={location} onChange={e => setLocation(e.target.value)}
                placeholder="Location (e.g. Delhi)"
                className="flex-1 py-3 outline-none text-sm bg-transparent placeholder-gray-400" />
            </div>
            <button type="submit" className="bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl hover:bg-blue-900 transition-colors text-sm">
              Search
            </button>
          </form>
          {!searched && (
            <div className="mt-5 flex flex-wrap gap-2 justify-center">
              <span className="text-xs text-gray-400 self-center">Popular:</span>
              {QUICK.map(q => (
                <button key={q} onClick={() => handleSearch(null, q)}
                  className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-blue-50 hover:text-blue-700 transition-colors">
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {searched && (
        <div className="max-w-5xl mx-auto px-4 py-6">
          <p className="text-sm text-gray-600 mb-4">
            {loading ? "Searching all platforms..." : <><span className="font-semibold text-gray-800">{filtered.length}</span> jobs found for "<span className="font-semibold">{query}</span>"</>}
          </p>

          {/* Time Filter */}
         <div className="flex gap-2 mb-3 flex-wrap">
  <span className="text-xs text-gray-500 self-center">Posted:</span>
  {[["Any",""],["24h","1"],["7 days","7"],["15 days","15"]].map(([label, val]) => (
    <button key={val} onClick={() => {
      setDays(val);
      setJobs(prev => {
        if (val === "") return prev;
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - parseInt(val || 9999));
        return prev.filter(j => {
          if (!j.postedAt) return true;
          return new Date(j.postedAt) >= cutoff;
        });
      });
    }}
      className={`text-xs px-3 py-1.5 rounded-full border transition-colors
        ${days === val ? "bg-blue-700 text-white border-blue-700" : "bg-white text-gray-600 border-gray-200 hover:border-blue-700 hover:text-blue-700"}`}>
      {label}
    </button>
  ))}
</div>

          {/* Platform Filter */}
          <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
            {PLATFORMS.map(p => (
              <button key={p} onClick={() => setActivePlatform(p)}
                className={`shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors
                  ${activePlatform === p ? "bg-blue-700 text-white border-blue-700" : "bg-white text-gray-600 border-gray-200 hover:border-blue-700 hover:text-blue-700"}`}>
                {p}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {loading
              ? Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
              : filtered.map((job, i) => <JobCard key={job.id} job={job} index={i} />)}
          </div>
          {!loading && filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-gray-500">No jobs found. Try different keywords.</p>
            </div>
          )}
        </div>
      )}

      {!searched && (
        <div className="max-w-5xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[["Adzuna","🔍"],["LinkedIn","💼"],["Google Jobs","🔵"],["Remotive","🌐"],["Internshala","🎓"]].map(([p,e]) => (
              <div key={p} className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                <div className="text-2xl mb-1">{e}</div>
                <p className="text-xs text-gray-600 font-medium">{p}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}