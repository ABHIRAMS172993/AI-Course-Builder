import { FaArrowRight } from "react-icons/fa6";
import { FaSpinner } from "react-icons/fa";

const GenerateButton = ({ loading, generateRoadmap, disabled }) => {
  return (
    <div className="pt-6 border-t border-slate-100">
      <button
        type="button"
        onClick={generateRoadmap}
        disabled={loading || disabled}
        className={`w-full flex items-center justify-center gap-2.5 rounded-xl py-3.5 px-6 text-sm sm:text-base font-bold text-white transition-all cursor-pointer ${
          loading
            ? "bg-slate-600 cursor-wait"
            : disabled
            ? "bg-slate-300 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md active:scale-[0.99]"
        }`}
      >
        {loading ? (
          <>
            <FaSpinner className="animate-spin text-base" />
            <span>Generating Roadmap...</span>
          </>
        ) : (
          <>
            <span>Generate Roadmap</span>
            <FaArrowRight size={13} />
          </>
        )}
      </button>
    </div>
  );
};

export default GenerateButton;
