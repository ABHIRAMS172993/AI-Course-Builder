import {
  FaLaptopCode,
  FaServer,
  FaLayerGroup,
  FaChartPie,
  FaRobot,
  FaCloud,
  FaCheck,
  FaBoxesStacked,
} from "react-icons/fa6";

const domainList = [
  {
    name: "Frontend Development",
    desc: "UI components, state management & styling",
    icon: FaLaptopCode,
  },
  {
    name: "Backend Development",
    desc: "APIs, databases, auth & server logic",
    icon: FaServer,
  },
  {
    name: "Full Stack Development",
    desc: "Client, server & system integration",
    icon: FaLayerGroup,
  },
  {
    name: "Data Science",
    desc: "Data modeling, analysis & visualization",
    icon: FaChartPie,
  },
  {
    name: "Machine Learning",
    desc: "Supervised learning, neural nets & LLMs",
    icon: FaRobot,
  },
  {
    name: "Cloud & DevOps",
    desc: "Deployments, Docker & cloud infrastructure",
    icon: FaCloud,
  },
];

const PreferredDomains = ({ domains, toggleDomain }) => {
  const selectAll = () => {
    domainList.forEach((d) => {
      if (!domains.includes(d.name)) {
        toggleDomain(d.name);
      }
    });
  };

  const clearAll = () => {
    domainList.forEach((d) => {
      if (domains.includes(d.name)) {
        toggleDomain(d.name);
      }
    });
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center shrink-0">
            <FaBoxesStacked size={17} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Preferred Domains
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Select one or more focus areas to include.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={selectAll}
            className="text-xs font-semibold px-2.5 py-1 rounded-lg text-blue-600 hover:bg-blue-50 transition cursor-pointer"
          >
            Select All
          </button>
          <span className="text-slate-300">|</span>
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold px-2.5 py-1 rounded-lg text-slate-500 hover:bg-slate-100 transition cursor-pointer"
          >
            Clear
          </button>
          <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
            {domains.length} selected
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {domainList.map((domain) => {
          const Icon = domain.icon;
          const isSelected = domains.includes(domain.name);

          return (
            <button
              key={domain.name}
              type="button"
              onClick={() => toggleDomain(domain.name)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                isSelected
                  ? "border-blue-600 bg-blue-50/40"
                  : "border-slate-200/90 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-base ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  <Icon />
                </div>

                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                    isSelected
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  {isSelected && <FaCheck size={10} />}
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-900">
                {domain.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                {domain.desc}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PreferredDomains;
