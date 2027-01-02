import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import {
  FaPaperPlane,
  FaTrash,
  FaRobot,
  FaUser,
  FaBookOpen,
} from "react-icons/fa6";

const quickPrompts = [
  "Explain this topic in simple terms",
  "Give me a practice coding problem",
  "Summarize the key takeaways",
  "How should I prepare for the quiz?",
];

const topicOptions = [
  "General Study",
  "Frontend Development",
  "Backend & APIs",
  "Data Structures & Algorithms",
  "Machine Learning",
  "System Design",
];

const Chat = () => {
  const API = import.meta.env.VITE_API_URL || "/api";
  const navigate = useNavigate();

  const [selectedTopic, setSelectedTopic] = useState("General Study");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const sendMessage = async (textOverride) => {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;

    const userMsg = {
      id: Date.now(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    if (!textOverride) setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem("access");
      const res = await axios.post(
        `${API}/chat/`,
        {
          message: text,
          topic: selectedTopic,
          history: updatedMessages.slice(-10).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPreviewMode(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            res.data.reply ||
            res.data.response ||
            res.data.message ||
            "No response received.",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        return;
      }

      // Graceful UI preview fallback when /api/chat/ backend is not yet wired
      setPreviewMode(true);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: `Preview response for "${selectedTopic}":\n\nI received your question: "${text}".\n\nOnce the backend endpoint POST /api/chat/ is connected, this assistant will reply with personalized explanations grounded in your roadmap.`,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setPreviewMode(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 antialiased">
      <Sidebar logout={logout} />

      <main className="flex-1 ml-0 lg:ml-8 pt-20 lg:pt-8 p-4 sm:p-6 lg:p-8 flex flex-col h-screen min-w-0">
        <div className="max-w-5xl w-full mx-auto flex flex-col flex-1 min-h-0 gap-4">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Study Chat
                </h1>
                {previewMode && (
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/70">
                    Frontend Preview
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Ask questions, practice concepts, and get help with your modules.
              </p>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-auto">
              {/* Topic Selector */}
              <div className="relative flex items-center">
                <FaBookOpen
                  size={12}
                  className="absolute left-3 text-slate-400 pointer-events-none"
                />
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="pl-8 pr-3 py-2 rounded-xl bg-white border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-xs focus:outline-hidden focus:border-blue-500 cursor-pointer"
                >
                  {topicOptions.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={clearChat}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200/90 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:border-rose-200 shadow-xs transition cursor-pointer"
                >
                  <FaTrash size={11} />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* Chat Container */}
          <div className="flex-1 min-h-0 bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col overflow-hidden">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto py-8">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-4">
                    <FaRobot size={22} />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    What would you like to learn?
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5 mb-6 leading-relaxed">
                    Select a topic above or start with a quick prompt below.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="text-left p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 hover:border-blue-300 text-xs font-medium text-slate-700 hover:text-blue-900 transition cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => {
                    const isUser = msg.role === "user";
                    return (
                      <div
                        key={msg.id}
                        className={`flex items-start gap-3 ${
                          isUser ? "flex-row-reverse" : ""
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs ${
                            isUser
                              ? "bg-blue-600 text-white"
                              : "bg-slate-100 text-slate-600 border border-slate-200/70"
                          }`}
                        >
                          {isUser ? <FaUser size={12} /> : <FaRobot size={14} />}
                        </div>

                        <div
                          className={`max-w-[82%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                            isUser
                              ? "bg-blue-600 text-white rounded-tr-sm"
                              : "bg-slate-50 border border-slate-200/80 text-slate-800 rounded-tl-sm"
                          }`}
                        >
                          {msg.content}
                          <div
                            className={`text-[10px] font-mono mt-1.5 ${
                              isUser ? "text-blue-100" : "text-slate-400"
                            }`}
                          >
                            {msg.timestamp}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {loading && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200/70 text-slate-600 flex items-center justify-center shrink-0">
                        <FaRobot size={14} />
                      </div>
                      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Composer */}
            <div className="p-3 sm:p-4 border-t border-slate-100 bg-slate-50/60 shrink-0">
              <div className="flex items-end gap-2.5 bg-white rounded-xl border border-slate-200/90 p-2 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10 transition">
                <textarea
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={`Ask a question about ${selectedTopic}...`}
                  className="flex-1 resize-none bg-transparent px-2 py-1.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden max-h-32"
                />
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center shrink-0 transition cursor-pointer disabled:cursor-not-allowed"
                >
                  <FaPaperPlane size={13} />
                </button>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 px-1">
                Press <span className="font-mono">Enter</span> to send ·{" "}
                <span className="font-mono">Shift + Enter</span> for a new line
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chat;
