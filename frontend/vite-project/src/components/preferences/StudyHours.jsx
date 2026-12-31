import { FaClock, FaCalendarDays, FaFire } from "react-icons/fa6";

const presets = [
  { hours: 5, label: "Casual" },
  { hours: 10, label: "Balanced" },
  { hours: 20, label: "Intensive" },
  { hours: 40, label: "Full-Time" },
];

const StudyHours = ({ value, setValue }) => {
  const getPacingDetails = () => {
    if (value <= 5) {
      return {
        label: "Casual pace",
        timeline: "8 – 12 Months",
        daily: "~45 mins / day",
      };
    }
    if (value <= 15) {
      return {
        label: "Balanced pace",
        timeline: "3 – 5 Months",
        daily: "~1.5 hours / day",
      };
    }
    if (value <= 25) {
      return {
        label: "Intensive pace",
        timeline: "6 – 10 Weeks",
        daily: "~3 hours / day",
      };
    }
    return {
      label: "Full-time pace",
      timeline: "3 – 5 Weeks",
      daily: "~6 hours / day",
    };
  };

  const pacing = getPacingDetails();
  const percentage = Math.min(Math.max(((value - 1) / 39) * 100, 0), 100);

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
          <FaClock size={17} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Weekly Study Hours
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            How many hours can you dedicate each week?
          </p>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {presets.map((preset) => {
          const isSelected = value === preset.hours;
          return (
            <button
              key={preset.hours}
              type="button"
              onClick={() => setValue(preset.hours)}
              className={`px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer flex items-center justify-between ${
                isSelected
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-white border-slate-200/80 hover:border-slate-300 text-slate-700"
              }`}
            >
              <span className="text-xs font-semibold">{preset.label}</span>
              <span
                className={`text-xs font-mono font-bold ${
                  isSelected ? "text-blue-100" : "text-slate-400"
                }`}
              >
                {preset.hours}h
              </span>
            </button>
          );
        })}
      </div>

      {/* Slider Box */}
      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold font-mono tabular-nums text-slate-900">
              {value}
            </span>
            <span className="text-xs sm:text-sm font-medium text-slate-500">
              hrs / week
            </span>
          </div>

          <span className="text-xs font-semibold text-slate-600 bg-white px-3 py-1 rounded-lg border border-slate-200/80">
            {pacing.label}
          </span>
        </div>

        <div>
          <input
            type="range"
            min={1}
            max={40}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer focus:outline-hidden"
            style={{
              background: `linear-gradient(to right, #2563eb 0%, #2563eb ${percentage}%, #e2e8f0 ${percentage}%, #e2e8f0 100%)`,
            }}
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-2">
            <span>1h</span>
            <span>10h</span>
            <span>20h</span>
            <span>30h</span>
            <span>40h</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200/60">
          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <FaCalendarDays size={13} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Est. Completion
              </p>
              <p className="text-xs font-bold text-slate-800">
                {pacing.timeline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <FaFire size={13} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Daily Effort
              </p>
              <p className="text-xs font-bold text-slate-800">
                {pacing.daily}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyHours;
