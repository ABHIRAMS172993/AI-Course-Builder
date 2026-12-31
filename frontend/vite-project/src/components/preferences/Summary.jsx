import {
  FaBriefcase,
  FaChartLine,
  FaClock,
  FaBoxesStacked,
} from "react-icons/fa6";

const Summary = ({ formData }) => {
  const domainsCount = formData.preferred_domains?.length || 0;

  return (
    <div className="space-y-4 pt-6 border-t border-slate-100">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Summary</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Review your selections before generating your roadmap.
        </p>
      </div>

      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-3.5 rounded-xl bg-white border border-slate-200/70">
            <div className="flex items-center gap-2 text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-1">
              <FaBriefcase size={11} className="text-blue-600" />
              <span>Career Goal</span>
            </div>
            <p className="text-sm font-bold text-slate-900 truncate">
              {formData.career_goal || "Not selected"}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-slate-200/70">
            <div className="flex items-center gap-2 text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-1">
              <FaChartLine size={11} className="text-emerald-600" />
              <span>Skill Level</span>
            </div>
            <p className="text-sm font-bold text-slate-900">
              {formData.skill_level}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-slate-200/70">
            <div className="flex items-center gap-2 text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-1">
              <FaClock size={11} className="text-indigo-600" />
              <span>Weekly Study</span>
            </div>
            <p className="text-sm font-bold font-mono text-slate-900">
              {formData.study_hours} hrs/week
            </p>
          </div>
        </div>

        <div className="pt-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2">
            <FaBoxesStacked size={12} className="text-slate-400" />
            <span>Preferred Domains ({domainsCount})</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {domainsCount > 0 ? (
              formData.preferred_domains.map((dom) => (
                <span
                  key={dom}
                  className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white text-slate-700 border border-slate-200/80"
                >
                  {dom}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400">
                No specific domains selected
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
