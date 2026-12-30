import { useState } from "react";
import {
  FaRocket,
  FaCode,
  FaServer,
  FaBrain,
  FaShieldAlt,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const techBadges = [
  {
    label: "Frontend",
    value: "React 19 + Vite + Tailwind",
    icon: FaCode,
    iconColor: "text-blue-600",
    bgHover: "hover:border-blue-300/80 hover:bg-blue-50/40",
  },
  {
    label: "Backend",
    value: "Django REST Framework",
    icon: FaServer,
    iconColor: "text-indigo-600",
    bgHover: "hover:border-indigo-300/80 hover:bg-indigo-50/40",
  },
  {
    label: "AI Engine",
    value: "Google Gemini AI",
    icon: FaBrain,
    iconColor: "text-purple-600",
    bgHover: "hover:border-purple-300/80 hover:bg-purple-50/40",
  },
  {
    label: "Security",
    value: "JWT Auth & Protected Routes",
    icon: FaShieldAlt,
    iconColor: "text-emerald-600",
    bgHover: "hover:border-emerald-300/80 hover:bg-emerald-50/40",
  },
];

const pipelineSteps = [
  {
    step: "01",
    title: "Goal Input & Persona",
    status: "Validated",
    statusColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    titleColor: "text-blue-400",
    dotColor: "bg-blue-400",
    description:
      "Extracts target role, current skill level, and weekly availability to calibrate pacing.",
  },
  {
    step: "02",
    title: "AI Generation & Resource Matching",
    status: "Dynamic",
    statusColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    titleColor: "text-indigo-400",
    dotColor: "bg-indigo-400",
    description:
      "Synthesizes a week-by-week curriculum mapped with curated videos, docs, and articles.",
  },
  {
    step: "03",
    title: "Assessments & Verified PDF Certificate",
    status: "Automated",
    statusColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    titleColor: "text-purple-400",
    dotColor: "bg-purple-400",
    description:
      "Tests conceptual depth with instant scoring and issues verifiable completion certificates.",
  },
];

const About = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="about" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6">
              Empowering Independent Learners with{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Intelligent Guidance
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
              AI Course Builder is designed to eliminate tutorial hell and
              fragmented study plans—turning any learning goal into a clear,
              actionable path.
            </p>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-8">
              By combining Generative AI with a structured curriculum engine, the
              platform delivers personalized weekly roadmaps, curated multi-modal
              resources, interactive quizzes, and verified completion certificates.
            </p>

            {/* Tech Stack Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {techBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className={`group flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${badge.bgHover}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center shadow-xs text-base shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className={badge.iconColor} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {badge.label}
                      </div>
                      <div className="text-xs font-bold text-slate-800 truncate">
                        {badge.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 active:scale-95 transition-all"
              >
                <FaRocket className="text-xs" />
                <span>Get Started Now</span>
                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 transition-colors"
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="relative">
            {/* Outer ambient glow */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600/15 via-indigo-600/15 to-purple-600/15 rounded-[2rem] blur-2xl pointer-events-none" />

            <div className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden border border-slate-700/60">
              {/* Subtle grid overlay */}
              <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(#94a3b8 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Background ambient lighting */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/20 blur-3xl rounded-full pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-indigo-500/20 blur-3xl rounded-full pointer-events-none" />

              <div className="relative z-10 space-y-6">
                {/* Card Header */}
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">
                      Platform Blueprint
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      End-to-End AI Learning Pipeline
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/15 text-blue-300 text-xs font-semibold border border-blue-400/25">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    Live Engine
                  </span>
                </div>

                {/* Interactive Pipeline Steps */}
                <div className="space-y-3">
                  {pipelineSteps.map((item, idx) => {
                    const isActive = activeStep === idx;
                    return (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        onMouseEnter={() => setActiveStep(idx)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                          isActive
                            ? "bg-slate-800/95 border-blue-500/40 shadow-lg shadow-blue-950/50"
                            : "bg-slate-800/45 border-slate-700/50 hover:bg-slate-800/70"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-2 h-2 rounded-full ${item.dotColor} ${
                                isActive ? "ring-4 ring-white/10" : "opacity-60"
                              }`}
                            />
                            <span className={`text-xs font-bold ${item.titleColor}`}>
                              <span className="font-mono">{item.step}.</span> {item.title}
                            </span>
                          </div>
                          <span
                            className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${item.statusColor}`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed pl-4.5">
                          {item.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Output Summary Strip */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                    <FaCheckCircle className="text-emerald-400" />
                    Structured Roadmaps
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                    <FaCheckCircle className="text-emerald-400" />
                    Smart Quizzes
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                    <FaCheckCircle className="text-emerald-400" />
                    PDF Certificates
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
