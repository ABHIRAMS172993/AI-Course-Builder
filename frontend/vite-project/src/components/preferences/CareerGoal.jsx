import { useState, useRef, useEffect } from "react";
import {
  FaBullseye,
  FaBriefcase,
  FaChevronDown,
  FaMagnifyingGlass,
  FaCheck,
  FaCode,
  FaRobot,
  FaDatabase,
  FaCloud,
} from "react-icons/fa6";

const careerCategories = [
  {
    category: "Full Stack & Web",
    icon: FaCode,
    color: "text-blue-500",
    roles: [
      {
        name: "Full Stack Developer",
        desc: "End-to-end web apps, modern frameworks & databases",
      },
      {
        name: "Frontend Developer",
        desc: "Interactive UI, component architectures & performance",
      },
      {
        name: "React Developer",
        desc: "Scalable React ecosystems & state management",
      },
      {
        name: "Backend Developer",
        desc: "APIs, databases & server-side architecture",
      },
      {
        name: "Python Developer",
        desc: "Backend services, automation & data handling",
      },
      {
        name: "Django Developer",
        desc: "Monolithic & REST API web applications",
      },
    ],
  },
  {
    category: "AI & Machine Learning",
    icon: FaRobot,
    color: "text-purple-500",
    roles: [
      {
        name: "AI Engineer",
        desc: "LLMs, prompt engineering, RAG & workflows",
      },
      {
        name: "Machine Learning Engineer",
        desc: "Model training, evaluation & deployment",
      },
      {
        name: "Deep Learning Engineer",
        desc: "Neural networks, transformers & generative AI",
      },
      {
        name: "NLP Engineer",
        desc: "Natural language processing & semantic search",
      },
    ],
  },
  {
    category: "Data Science & Analytics",
    icon: FaDatabase,
    color: "text-emerald-500",
    roles: [
      {
        name: "Data Scientist",
        desc: "Statistical inference, predictive modeling & ML",
      },
      {
        name: "Data Analyst",
        desc: "Business insights, dashboards & data exploration",
      },
      {
        name: "Business Intelligence Analyst",
        desc: "KPI architecture, reporting & data pipelines",
      },
    ],
  },
  {
    category: "DevOps & Cloud",
    icon: FaCloud,
    color: "text-amber-500",
    roles: [
      {
        name: "DevOps / Cloud Engineer",
        desc: "CI/CD pipelines, containers & cloud architecture",
      },
      {
        name: "Software Engineer",
        desc: "Core computer science, system design & scalable apps",
      },
    ],
  },
];

const popularRoles = [
  "Full Stack Developer",
  "AI Engineer",
  "Frontend Developer",
  "Machine Learning Engineer",
  "Python Developer",
  "Data Scientist",
];

const CareerGoal = ({ value, setValue }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCategories = careerCategories
    .map((cat) => ({
      ...cat,
      roles: cat.roles.filter(
        (role) =>
          role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          role.desc.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((cat) => cat.roles.length > 0);

  const selectedRoleInfo = careerCategories
    .flatMap((c) => c.roles)
    .find((r) => r.name.toLowerCase() === (value || "").toLowerCase());

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
          <FaBullseye size={18} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Career Goal</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Choose the target role for your learning roadmap.
          </p>
        </div>
      </div>

      {/* Quick-Picks */}
      <div className="flex flex-wrap gap-2">
        {popularRoles.map((role) => {
          const isSelected = value === role;
          return (
            <button
              key={role}
              type="button"
              onClick={() => {
                setValue(role);
                setIsOpen(false);
              }}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                isSelected
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-slate-50 border-slate-200/80 text-slate-700 hover:border-blue-300 hover:bg-blue-50/40"
              }`}
            >
              {role}
            </button>
          );
        })}
      </div>

      {/* Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <div
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between p-3.5 rounded-xl border bg-white cursor-pointer transition-all ${
            isOpen
              ? "border-blue-600 ring-2 ring-blue-500/15"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
              <FaBriefcase size={14} />
            </div>
            <div className="truncate">
              {value ? (
                <div>
                  <span className="block text-sm font-bold text-slate-900 truncate">
                    {value}
                  </span>
                  <span className="block text-xs text-slate-500 truncate">
                    {selectedRoleInfo
                      ? selectedRoleInfo.desc
                      : "Custom career goal"}
                  </span>
                </div>
              ) : (
                <span className="text-sm text-slate-400">
                  Select or search a career goal...
                </span>
              )}
            </div>
          </div>

          <FaChevronDown
            size={12}
            className={`text-slate-400 shrink-0 ml-3 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-blue-600" : ""
            }`}
          />
        </div>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-slate-200 shadow-lg z-30 overflow-hidden">
            <div className="p-2.5 border-b border-slate-100 bg-slate-50/70">
              <div className="relative">
                <FaMagnifyingGlass
                  size={12}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search roles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-500"
                  autoFocus
                />
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto p-2 divide-y divide-slate-100">
              {filteredCategories.length > 0 ? (
                filteredCategories.map((cat) => {
                  const CatIcon = cat.icon;
                  return (
                    <div key={cat.category} className="py-2 first:pt-1 last:pb-1">
                      <div className="flex items-center gap-2 px-2.5 py-1 mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        <CatIcon size={11} className={cat.color} />
                        <span>{cat.category}</span>
                      </div>
                      <div className="space-y-0.5">
                        {cat.roles.map((role) => {
                          const isSelected = value === role.name;
                          return (
                            <button
                              key={role.name}
                              type="button"
                              onClick={() => {
                                setValue(role.name);
                                setIsOpen(false);
                                setSearchQuery("");
                              }}
                              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-blue-50 text-blue-900"
                                  : "hover:bg-slate-50 text-slate-800"
                              }`}
                            >
                              <div>
                                <div className="text-xs sm:text-sm font-semibold">
                                  {role.name}
                                </div>
                                <p className="text-[11px] text-slate-500">
                                  {role.desc}
                                </p>
                              </div>
                              {isSelected && (
                                <FaCheck
                                  size={12}
                                  className="text-blue-600 shrink-0 ml-2"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-5 text-center">
                  <p className="text-xs text-slate-500 mb-2">
                    No matching role found.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setValue(searchQuery);
                      setIsOpen(false);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition cursor-pointer"
                  >
                    Use &ldquo;{searchQuery}&rdquo;
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerGoal;
