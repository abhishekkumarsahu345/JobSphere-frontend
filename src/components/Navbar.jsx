import { Link, useLocation } from "react-router-dom";
import { Briefcase, Bookmark, User } from "lucide-react";

export const PLATFORM_COLORS = {
  adzuna: { bg: "bg-blue-100", text: "text-blue-700", label: "Adzuna" },
  remotive: { bg: "bg-green-100", text: "text-green-700", label: "Remotive" },
  serpapi: { bg: "bg-yellow-100", text: "text-yellow-700", label: "Google Jobs" },
  linkedin: { bg: "bg-sky-100", text: "text-sky-700", label: "LinkedIn" },
  internshala: { bg: "bg-orange-100", text: "text-orange-700", label: "Internshala" },
};

export default function Navbar() {
  const location = useLocation();
 const links = [
    { to: "/", label: "Search" },
    { to: "/saved", label: "Saved" },
    { to: "/profile", label: "Profile" },
  ];
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
            <Briefcase size={15} className="text-white" />
          </div>
          <span className="font-bold text-blue-700 text-lg">JobSphere</span>
          <span className="text-xs bg-orange-400 text-white px-1.5 py-0.5 rounded font-medium">AI</span>
        </Link>
        <div className="flex items-center gap-1">
          {links.map((l) => (
            <Link key={l.to} to={l.to}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors
                ${location.pathname === l.to ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-100"}`}>
               {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}