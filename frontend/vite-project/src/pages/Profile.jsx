import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaCircleUser,
  FaEnvelope,
  FaUser,
  FaCalendarDays,
  FaRoad,
  FaBook,
  FaClipboardCheck,
  FaCertificate,
  FaArrowRotateRight,
  FaTriangleExclamation,
  FaShieldHalved,
  FaArrowRight,
  FaCircleCheck,
  FaClockRotateLeft,
} from "react-icons/fa6";
import Sidebar from "../components/Sidebar";

const Profile = () => {
  const API = import.meta.env.VITE_API_URL || "/api";
  const navigate = useNavigate();

  // Cached user info for instant rendering
  const cachedUser = JSON.parse(localStorage.getItem("user") || "null");

  const [profile, setProfile] = useState(cachedUser);
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(!cachedUser);
  const [error, setError] = useState(null);

  const logout = useCallback(() => {
    localStorage.clear();
    navigate("/login");
  }, [navigate]);

  const loadData = useCallback(async () => {
    const token = localStorage.getItem("access");

    if (!token) {
      navigate("/login");
      return;
    }

    setLoading(true);
    setError(null);

    const authHeaders = {
      headers: { Authorization: `Bearer ${token}` },
    };

    try {
      const [profileRes, activityRes] = await Promise.allSettled([
        axios.get(`${API}/roadmap/profile/`, authHeaders),
        axios.get(`${API}/roadmap/latest-roadmap-time/`, authHeaders),
      ]);

      if (profileRes.status === "fulfilled") {
        setProfile(profileRes.value.data);
      } else {
        const status = profileRes.reason?.response?.status;
        if (status === 401) {
          logout();
          return;
        }
        if (!cachedUser) {
          setError(
            status === 502
              ? "Backend server is unreachable (502 Bad Gateway). Please make sure the Django server is running."
              : "Failed to load profile. Please check your connection."
          );
        }
      }

      if (activityRes.status === "fulfilled") {
        setActivity(activityRes.value.data);
      }
    } catch (err) {
      console.error("Profile load error:", err);
      if (!cachedUser) {
        setError("An unexpected error occurred while loading your profile.");
      }
    } finally {
      setLoading(false);
    }
  }, [API, logout, navigate]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const displayName = profile?.first_name
    ? `${profile.first_name} ${profile.last_name || ""}`.trim()
    : profile?.username || "Learner";

  const avatarInitial = (profile?.first_name || profile?.username || "U")
    .charAt(0)
    .toUpperCase();

  const stats = [
    {
      label: "Active Roadmaps",
      value: profile?.roadmaps ?? 0,
      icon: FaRoad,
      color: "text-blue-600",
      bg: "bg-blue-50 border-blue-100",
      hover: "hover:border-blue-300",
      path: "/myroadmaps",
    },
    {
      label: "Completed Tracks",
      value: profile?.completed_courses ?? 0,
      icon: FaBook,
      color: "text-emerald-600",
      bg: "bg-emerald-50 border-emerald-100",
      hover: "hover:border-emerald-300",
      path: "/roadmap",
    },
    {
      label: "Quizzes Passed",
      value: profile?.quiz_passed ?? 0,
      icon: FaClipboardCheck,
      color: "text-amber-600",
      bg: "bg-amber-50 border-amber-100",
      hover: "hover:border-amber-300",
      path: "/quiz/results",
    },
    {
      label: "Certificates",
      value: profile?.certificates ?? 0,
      icon: FaCertificate,
      color: "text-violet-600",
      bg: "bg-violet-50 border-violet-100",
      hover: "hover:border-violet-300",
      path: "/certificates",
    },
  ];

  // Loading state when no cached user exists
  if (loading && !profile) {
    return (
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar logout={logout} />
        <div className="flex-1 ml-0 lg:ml-8 flex flex-col justify-center items-center p-6 text-center">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center animate-spin mb-4">
            <FaArrowRotateRight size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Loading Profile...</h2>
          <p className="text-sm text-slate-500 mt-1">
            Connecting to learning servers
          </p>
        </div>
      </div>
    );
  }

  // Fatal error state when no cached user exists
  if (error && !profile) {
    return (
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar logout={logout} />
        <div className="flex-1 ml-0 lg:ml-8 flex flex-col justify-center items-center p-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200/60 flex items-center justify-center mb-4">
            <FaTriangleExclamation size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-800">
            Unable to Load Profile
          </h2>
          <p className="text-sm text-slate-500 max-w-md mt-2">{error}</p>
          <button
            onClick={loadData}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-sm transition cursor-pointer"
          >
            <FaArrowRotateRight size={14} />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 antialiased">
      <Sidebar logout={logout} />

      <main className="flex-1 ml-0 lg:ml-8 pt-20 lg:pt-10 p-4 sm:p-6 lg:p-10 transition-all duration-300 min-w-0">
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
          {/* Degraded / Offline Warning Banner */}
          {error && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-800 flex items-center justify-between gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5">
                <FaTriangleExclamation className="text-amber-600 shrink-0" />
                <span>{error}</span>
              </div>
              <button
                onClick={loadData}
                className="font-bold underline hover:text-amber-900 shrink-0 cursor-pointer"
              >
                Retry
              </button>
            </div>
          )}

          {/* Clean Profile Identity Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left min-w-0">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white text-3xl font-bold shadow-md shadow-blue-600/20 shrink-0">
                  {avatarInitial}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight break-words">
                      {displayName}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Active Learner
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 mt-1.5 text-xs sm:text-sm text-slate-500">
                    <span className="font-mono text-blue-600 font-semibold">
                      @{profile?.username || "username"}
                    </span>
                    <span className="hidden sm:inline text-slate-300">•</span>
                    <span className="break-all">
                      {profile?.email || "No email registered"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center md:justify-end gap-2.5 shrink-0">
                <button
                  onClick={() => navigate("/myroadmaps")}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 transition cursor-pointer"
                >
                  My Roadmaps
                </button>
                <button
                  onClick={() => navigate("/certificates")}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-sm shadow-blue-600/20 transition cursor-pointer"
                >
                  <FaCertificate size={12} />
                  <span>Certificates</span>
                </button>
              </div>
            </div>
          </div>

          {/* 4-Column Learning Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <button
                  key={stat.label}
                  type="button"
                  onClick={() => navigate(stat.path)}
                  className={`group bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${stat.hover}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-105 transition-transform`}
                    >
                      <Icon size={17} />
                    </div>
                    <FaArrowRight
                      size={11}
                      className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition-all"
                    />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900">
                    {stat.value}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-1">
                    {stat.label}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Bottom Grid: Account Identity & Recent Learning Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Account Information Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <h2 className="text-base font-bold text-slate-900">
                  Account Identity
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2.5 py-0.5 rounded-full">
                  <FaShieldHalved size={10} />
                  Verified
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <FaCircleUser size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Full Name
                    </p>
                    <p className="text-sm font-semibold text-slate-800 truncate">
                      {profile?.first_name
                        ? `${profile.first_name} ${profile.last_name || ""}`.trim()
                        : "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <FaUser size={14} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Username
                    </p>
                    <p className="text-sm font-mono font-semibold text-slate-800 truncate">
                      {profile?.username || "—"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                    <FaEnvelope size={14} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Email Address
                    </p>
                    <p className="text-sm font-semibold text-slate-800 break-all">
                      {profile?.email || "—"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <FaCalendarDays size={14} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Member Since
                    </p>
                    <p className="text-sm font-mono font-semibold text-slate-800">
                      {profile?.date_joined
                        ? new Date(profile.date_joined).toLocaleDateString(
                            undefined,
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )
                        : "Active Learner"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Learning Activity */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <div className="flex items-center gap-2.5">
                  <FaClockRotateLeft className="text-blue-600" size={15} />
                  <h2 className="text-base font-bold text-slate-900">
                    Recent Learning Activity
                  </h2>
                </div>
                <button
                  onClick={() => navigate("/roadmap")}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Open Roadmap</span>
                  <FaArrowRight size={10} />
                </button>
              </div>

              {activity ? (
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200/70 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
                      <FaCircleCheck className="text-emerald-500" size={11} />
                      Week {activity.week}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {new Date(activity.completed_at).toLocaleDateString(
                        undefined,
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {activity.topic}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 break-words">
                      {activity.resource}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="py-10 px-4 text-center rounded-2xl bg-slate-50/70 border border-dashed border-slate-200">
                  <p className="text-sm font-semibold text-slate-700">
                    No recent module completions yet
                  </p>
                  <p className="text-xs text-slate-400 mt-1 mb-4">
                    Complete a resource in your active roadmap to see your progress timeline here.
                  </p>
                  <button
                    onClick={() => navigate("/roadmap")}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
                  >
                    <span>Resume Learning</span>
                    <FaArrowRight size={10} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
