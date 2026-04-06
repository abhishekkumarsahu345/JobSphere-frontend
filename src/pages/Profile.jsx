import { useState } from "react";
import { User, Save, CheckCircle } from "lucide-react";

const SUGGESTIONS = ["React","Node.js","JavaScript","Python","Java","MongoDB","SQL","TypeScript","Express","HTML/CSS","Git","AWS","Docker","Figma"];

export default function Profile() {
  const [skills, setSkills] = useState(localStorage.getItem("userSkills") || "");
  const [name, setName] = useState(localStorage.getItem("userName") || "");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    localStorage.setItem("userSkills", skills);
    localStorage.setItem("userName", name);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function addSkill(s) {
    const current = skills.split(",").map(x => x.trim()).filter(Boolean);
    if (!current.includes(s)) setSkills([...current, s].join(", "));
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <User size={20} className="text-blue-700" />
        <h1 className="text-xl font-bold text-gray-800">My Profile & Skills</h1>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1.5">Your Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)}
            placeholder="e.g. Rahul Sharma"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-700 transition-colors" />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1.5">
            Your Skills <span className="font-normal text-gray-400">(used for AI Match Scoring)</span>
          </label>
          <textarea value={skills} onChange={e => setSkills(e.target.value)}
            placeholder="e.g. React, Node.js, MongoDB, JavaScript"
            rows={4}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-700 transition-colors resize-none" />
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-2">Quick add:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => addSkill(s)}
                className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full hover:bg-blue-50 hover:text-blue-700 transition-colors">
                + {s}
              </button>
            ))}
          </div>
        </div>
        <button onClick={handleSave}
          className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white font-semibold py-3 rounded-xl hover:bg-blue-900 transition-colors text-sm">
          {saved ? <><CheckCircle size={16} /> Saved!</> : <><Save size={16} /> Save Profile</>}
        </button>
        {saved && <p className="text-center text-sm text-green-600">✓ Skills saved! Now search jobs to see AI Match Scores.</p>}
      </div>
      <div className="mt-4 bg-blue-50 rounded-xl p-4 text-sm text-blue-800">
        <p className="font-semibold mb-1">How AI Match works:</p>
        <p className="text-gray-600">Claude reads each job + your skills and gives a % match score.</p>
      </div>
    </div>
  );
}