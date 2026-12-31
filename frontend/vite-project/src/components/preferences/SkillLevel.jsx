import {
  FaSeedling,
  FaCodeBranch,
  FaMountain,
  FaCheck,
  FaLayerGroup,
} from "react-icons/fa6";

const levels = [
  {
    title: "Beginner",
    experience: "0 - 1 Years",
    description:
      "Starting out or switching fields. Covers fundamentals and guided practice.",
    icon: FaSeedling,
    iconActive: "bg-emerald-100 text-emerald-600",
    borderActive: "border-emerald-600 bg-emerald-50/30",
    checkBg: "bg-emerald-600",
  },
  {
    title: "Intermediate",
    experience: "1 - 3 Years",
    description:
      "Comfortable with basics. Focuses on real-world projects, APIs, and architecture.",
    icon: FaCodeBranch,
    iconActive: "bg-blue-100 text-blue-600",
    borderActive: "border-blue-600 bg-blue-50/30",
    checkBg: "bg-blue-600",
  },
  {
    title: "Advanced",
    experience: "3+ Years",
    description:
      "Experienced developer. Skips basics for system design, optimization, and internals.",
    icon: FaMountain,
    iconActive: "bg-purple-100 text-purple-600",
    borderActive: "border-purple-600 bg-purple-50/30",
    checkBg: "bg-purple-600",
  },
];

const SkillLevel = ({ value, setValue }) => {
  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
          <FaLayerGroup size={17} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Current Skill Level
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Match the roadmap difficulty to your current experience.
          </p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {levels.map((level) => {
          const Icon = level.icon;
          const isSelected = value === level.title;

          return (
            <button
              key={level.title}
              type="button"
              onClick={() => setValue(level.title)}
              className={`relative text-left p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? `${level.borderActive} shadow-xs`
                  : "border-slate-200/80 bg-white hover:border-slate-300"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                      isSelected
                        ? level.iconActive
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <Icon />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-medium text-slate-400">
                      {level.experience}
                    </span>

                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                        isSelected
                          ? `${level.checkBg} text-white`
                          : "border border-slate-300 bg-white"
                      }`}
                    >
                      {isSelected && <FaCheck size={10} />}
                    </div>
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900">
                  {level.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  {level.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SkillLevel;
