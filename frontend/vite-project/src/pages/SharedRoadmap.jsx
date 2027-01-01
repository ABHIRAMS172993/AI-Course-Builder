import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  FaGraduationCap,
  FaClock,
  FaCopy,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaUser,
  FaCircleExclamation,
} from "react-icons/fa6";

const SharedRoadmap = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const API = import.meta.env.VITE_API_URL || "/api";

  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cloning, setCloning] = useState(false);
  const [error, setError] = useState("");

  const isAuthenticated = Boolean(localStorage.getItem("access"));

  useEffect(() => {
    const fetchShared = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API}/roadmap/shared/${token}/`);
        setRoadmap(res.data);
      } catch (err) {
        setError(
          err.response?.data?.error ||
            "This shared roadmap was not found or is no longer public."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchShared();
  }, [API, token]);

  const handleClone = async () => {
    const access = localStorage.getItem("access");
    if (!access) {
      navigate("/login");
      return;
    }

    try {
      setCloning(true);
      const res = await axios.post(
        `${API}/roadmap/shared/${token}/clone/`,
        {},
        {
          headers: {
            Authorization: `Bearer ${access}`,
          },
        }
      );
      navigate(`/roadmap/${res.data.roadmap_id}`);
    } catch (err) {
      alert(err.response?.data?.error || "Failed to clone roadmap.");
    } finally {
      setCloning(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 text-slate-900">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <FaGraduationCap size={16} />
            </div>
            <span className="font-bold text-sm sm:text-base tracking-tight">
              AI Course Builder
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            {isAuthenticated ? (
              <button
                onClick={() => navigate("/dashboard")}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
              >
                Dashboard
              </button>
            ) : (
              <Link
                to="/login"
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
              >
                Sign in
              </Link>
            )}

            {roadmap && (
              <button
                onClick={handleClone}
                disabled={cloning}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs disabled:opacity-60 transition cursor-pointer"
              >
                <FaCopy size={11} />
                <span>
                  {cloning
                    ? "Cloning..."
                    : isAuthenticated
                    ? "Clone to My Roadmaps"
                    : "Sign in to Clone"}
                </span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-xs">
            <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm font-medium text-slate-600">
              Loading shared roadmap...
            </p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center max-w-md mx-auto shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
              <FaCircleExclamation size={22} />
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              Roadmap Unavailable
            </h1>
            <p className="text-sm text-slate-500 mt-2">{error}</p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition"
            >
              <span>Go Home</span>
              <FaArrowRight size={11} />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 mb-3">
                    Shared Roadmap Template · Read-Only
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    {roadmap.goal}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <FaUser size={12} className="text-slate-400" />
                      Created by{" "}
                      <strong className="text-slate-700">{roadmap.author}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <FaClock size={12} className="text-slate-400" />
                      {roadmap.weeks?.length || 0} Weeks
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleClone}
                  disabled={cloning}
                  className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm disabled:opacity-60 transition cursor-pointer shrink-0"
                >
                  <FaCopy size={13} />
                  <span>
                    {cloning
                      ? "Cloning..."
                      : isAuthenticated
                      ? "Clone to My Roadmaps"
                      : "Sign in to Clone"}
                  </span>
                </button>
              </div>
            </div>

            {/* Weeks List */}
            <div className="space-y-4">
              {roadmap.weeks?.map((week) => (
                <div
                  key={week.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                      Week {week.week}
                    </span>
                    <span className="text-xs font-mono text-slate-500 inline-flex items-center gap-1.5">
                      <FaClock size={11} />
                      {week.hours} hrs
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 mt-2">
                    {week.topic?.name || week.topic}
                  </h2>

                  {week.topic?.resources && week.topic.resources.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Included Resources
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {week.topic.resources.map((res) => (
                          <a
                            key={res.id}
                            href={res.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200/70 hover:border-blue-200 transition group"
                          >
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-blue-700 truncate">
                                {res.title}
                              </p>
                              <p className="text-[11px] font-mono text-slate-400 uppercase mt-0.5">
                                {res.resource_type}
                              </p>
                            </div>
                            <FaArrowUpRightFromSquare
                              size={11}
                              className="text-slate-400 group-hover:text-blue-600 shrink-0"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default SharedRoadmap;
