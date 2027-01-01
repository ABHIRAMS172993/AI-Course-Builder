import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  FaCircleCheck,
  FaCircleXmark,
  FaGraduationCap,
  FaUser,
  FaAward,
  FaCalendarDays,
  FaArrowLeft,
  FaShieldHalved,
} from "react-icons/fa6";

const VerifyCertificate = () => {
  const { id } = useParams();
  const API = import.meta.env.VITE_API_URL || "/api";

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const verify = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API}/roadmap/verify/${id}/`);
        setData(res.data);
      } catch (err) {
        setError(
          err.response?.data?.error ||
            "Certificate not found or verification ID is invalid."
        );
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, [API, id]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between px-4 py-10">
      <div className="max-w-xl w-full mx-auto my-auto">
        {/* Brand */}
        <div className="flex justify-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 text-slate-900">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <FaGraduationCap size={18} />
            </div>
            <span className="font-bold text-lg tracking-tight">
              AI Course Builder
            </span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm font-medium text-slate-600">
                Verifying credential...
              </p>
            </div>
          ) : error || !data?.verified ? (
            <div className="p-8 sm:p-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mx-auto mb-4">
                <FaCircleXmark size={26} />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">
                Verification Failed
              </h1>
              <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">
                {error}
              </p>
              <div className="mt-6">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition"
                >
                  <FaArrowLeft size={12} />
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          ) : (
            <div>
              {/* Verified Top Banner */}
              <div className="bg-emerald-50 border-b border-emerald-200/70 px-6 py-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <FaCircleCheck size={20} />
                  </div>
                  <div>
                    <h1 className="text-base sm:text-lg font-bold text-emerald-950">
                      Verified Certificate
                    </h1>
                    <p className="text-xs text-emerald-700">
                      This credential is authentic and issued by AI Course Builder.
                    </p>
                  </div>
                </div>
                <FaShieldHalved className="text-emerald-600 hidden sm:block" size={22} />
              </div>

              {/* Credential Details */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Completed Track / Goal
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                    {data.career_goal || data.course_name}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                    <FaUser className="text-blue-600 mt-0.5 shrink-0" size={14} />
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Awarded To
                      </p>
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {data.learner_name}
                      </p>
                      <p className="text-xs font-mono text-slate-500">
                        @{data.username}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                    <FaAward className="text-indigo-600 mt-0.5 shrink-0" size={15} />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Average Quiz Score
                      </p>
                      <p className="text-sm font-bold font-mono tabular-nums text-slate-900">
                        {data.average_quiz_percentage}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                    <FaCalendarDays className="text-emerald-600 mt-0.5 shrink-0" size={14} />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Issued On
                      </p>
                      <p className="text-sm font-semibold font-mono text-slate-900">
                        {new Date(data.issued_at).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                    <FaShieldHalved className="text-slate-500 mt-0.5 shrink-0" size={14} />
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Certificate ID
                      </p>
                      <p className="text-xs font-mono text-slate-700 break-all">
                        {data.certificate_number}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition"
          >
            <FaArrowLeft size={10} />
            <span>Go to AI Course Builder</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyCertificate;
