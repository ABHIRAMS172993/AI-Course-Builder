import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import PreferenceHeader from "../components/preferences/PreferenceHeader";
import CareerGoal from "../components/preferences/CareerGoal";
import SkillLevel from "../components/preferences/SkillLevel";
import StudyHours from "../components/preferences/StudyHours";
import PreferredDomains from "../components/preferences/PreferredDomains";
import Summary from "../components/preferences/Summary";
import GenerateButton from "../components/preferences/GenerateButton";

const Preferences = () => {
  const API = import.meta.env.VITE_API_URL || "/api";
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    career_goal: "",
    skill_level: "Beginner",
    learning_style: "Reading",
    study_hours: 10,
    preferred_domains: ["Frontend Development", "Backend Development"],
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleDomain = (domain) => {
    setFormData((prev) => {
      if (prev.preferred_domains.includes(domain)) {
        return {
          ...prev,
          preferred_domains: prev.preferred_domains.filter((d) => d !== domain),
        };
      }
      return {
        ...prev,
        preferred_domains: [...prev.preferred_domains, domain],
      };
    });
  };

  const generateRoadmap = async () => {
    if (!formData.career_goal) {
      alert("Please choose or enter a career goal before generating.");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("access");

      await axios.post(
        `${API}/roadmap/generate/`,
        {
          goal: formData.career_goal,
          skill_level: formData.skill_level,
          learning_style: formData.learning_style,
          weekly_study_hours: formData.study_hours,
          preferred_domains: formData.preferred_domains,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/roadmap");
    } catch (error) {
      console.error("Axios Error:", error);

      if (error.response?.data) {
        const errorMsg =
          error.response.data.error ||
          error.response.data.detail ||
          error.response.data.message ||
          JSON.stringify(error.response.data);
        alert(errorMsg);
      } else {
        alert(
          error.message ||
            "Failed to generate roadmap. Please verify the backend connection."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 antialiased">
      <Sidebar logout={logout} />

      <main className="flex-1 ml-0 lg:ml-8 pt-20 lg:pt-10 p-4 sm:p-6 lg:p-10 transition-all duration-300 min-w-0">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          <PreferenceHeader />

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="p-5 sm:p-8 space-y-8 sm:space-y-10">
              <CareerGoal
                value={formData.career_goal}
                setValue={(value) => updateField("career_goal", value)}
              />

              <div className="h-px bg-slate-100" />

              <SkillLevel
                value={formData.skill_level}
                setValue={(value) => updateField("skill_level", value)}
              />

              <div className="h-px bg-slate-100" />

              <StudyHours
                value={formData.study_hours}
                setValue={(value) => updateField("study_hours", value)}
              />

              <div className="h-px bg-slate-100" />

              <PreferredDomains
                domains={formData.preferred_domains}
                toggleDomain={toggleDomain}
              />

              <Summary formData={formData} />

              <GenerateButton
                loading={loading}
                disabled={!formData.career_goal}
                generateRoadmap={generateRoadmap}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Preferences;
