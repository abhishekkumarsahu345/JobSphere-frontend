import { useState, useEffect } from "react";
import { Bookmark } from "lucide-react";
import axios from "axios";
import JobCard from "../components/JobCard";
import SkeletonCard from "../components/SkeletonCard";

export default function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/saved")
      .then(r => setJobs(r.data.jobs || []))
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Bookmark size={20} className="text-blue-700" />
        <h1 className="text-xl font-bold text-gray-800">Saved Jobs</h1>
        {!loading && <span className="text-sm text-gray-500">({jobs.length} saved)</span>}
      </div>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔖</div>
          <p className="text-gray-500 font-medium">No saved jobs yet.</p>
          <a href="/" className="inline-block mt-4 text-blue-700 text-sm font-semibold hover:underline">Search Jobs →</a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job, i) => <JobCard key={job.id || i} job={job} index={i} />)}
        </div>
      )}
    </div>
  );
}