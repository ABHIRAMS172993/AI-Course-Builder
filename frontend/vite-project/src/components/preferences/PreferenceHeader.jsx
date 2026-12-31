import { useState, useEffect } from "react";
import axios from "axios";
import { FaClockRotateLeft } from "react-icons/fa6";

const PreferenceHeader = () => {
  const API = import.meta.env.VITE_API_URL || "/api";

  const [lastGenerated, setLastGenerated] = useState("Never");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmapDate = async () => {
      const token = localStorage.getItem("access");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${API}/roadmap/my-roadmaps/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.data && response.data.length > 0) {
          const latestDate = new Date(response.data[0].created_at);

          setLastGenerated(
            latestDate.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          );
        }
      } catch (err) {
        console.error("Error fetching roadmap date:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmapDate();
  }, [API]);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Roadmap Preferences
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-1">
          Set your career goal, skill level, and weekly schedule to create your learning roadmap.
        </p>
      </div>

      <div className="self-start sm:self-auto inline-flex items-center gap-2.5 px-3.5 py-2 bg-white rounded-xl border border-slate-200/90 shadow-xs text-xs">
        <FaClockRotateLeft className="text-slate-400" size={12} />
        <span className="text-slate-500 font-medium">Last generated:</span>
        <span className="font-mono font-semibold text-slate-800">
          {loading ? "..." : lastGenerated}
        </span>
      </div>
    </div>
  );
};

export default PreferenceHeader;
