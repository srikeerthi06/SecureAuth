import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { 
  ShieldCheck, 
  ChevronLeft, 
  Save, 
  CheckCircle,
  Lock,
  HelpCircle,
  ArrowRight,
  Shield,
  Fingerprint,
  AlertCircle,
  Sparkles,
  ChevronDown,
  Key
} from "lucide-react";

function RecoverySetup() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([
    { question: "", answer: "" },
    { question: "", answer: "" },
    { question: "", answer: "" },
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [error, setError] = useState("");

  const availableQuestions = [
    "What was the exact name of your first email account?",
    "What was the first password hint you ever created? (Not the password itself)",
    "What was the model of your first laptop or computer?",
    "What was the registration number of your first vehicle?",
    "What is the last four digits of your oldest active mobile number?",
    "What was the first bank where you opened an account?",
    "What is the nickname only your parents or grandparents call you?",
    "What was the first company where you received a salary?",
    "What was the name of the first apartment or house you lived in?",
    "What was your first Wi-Fi network name (SSID)?",
    "What was your first online username or gaming ID?",
    "What was the first city you visited without your family?",
    "What was the exact title of your first school project?",
    "What was the first book you personally purchased?",
    "What was the first domain name or website you created?",
    "What was the first programming language you learned?",
    "What was the first mobile application you purchased?",
    "What was your first employee ID or student ID number?",
    "What was the first company that rejected your job application?",
    "What was the first vehicle registration number in your family that you remember?",
  ];

  const handleChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
    setError("");
  };

  const handleSubmit = async () => {
    // Empty validation
    if (
      questions.some(
        (q) => q.question.trim() === "" || q.answer.trim() === ""
      )
    ) {
      setError("Please answer all recovery questions.");
      return;
    }

    // Duplicate validation
    const selectedQuestions = questions.map((q) => q.question);

    if (new Set(selectedQuestions).size !== selectedQuestions.length) {
      setError("Please select three different recovery questions.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/recovery/setup",
        { questions },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        // Show success message before navigating
        setError("");
        alert("✅ Recovery questions saved successfully!");
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const completedCount = questions.filter(q => q.question && q.answer).length;

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white flex items-center justify-center p-4 font-sans antialiased relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/3 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-2xl relative animate-in fade-in slide-in-from-bottom-8 duration-700">
        
        {/* Back Button */}
        <Link 
          to="/dashboard" 
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-all duration-300 mb-6 group"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </Link>

        {/* Main Card */}
        <div className="bg-[#111214] border border-white/5 rounded-2xl p-8 shadow-2xl shadow-black/50 hover:border-white/10 transition-all duration-500">
          
          {/* Header with Animation */}
          <div className="text-center mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <div className="relative inline-block group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25 mx-auto mb-4 transition-all duration-500 group-hover:scale-110 group-hover:shadow-blue-500/40">
                <Lock className="w-10 h-10 text-white transition-transform duration-500 group-hover:rotate-12" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#111214] animate-pulse" />
              <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-400 rounded-full border-2 border-[#111214] animate-ping" />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-2 flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
              Setup Recovery Questions
            </h2>
            
            <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
              Choose three unique recovery questions and provide answers. 
              These will help recover your account if you lose access.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-rose-400 font-medium">Error</p>
                <p className="text-xs text-rose-300/70">{error}</p>
              </div>
            </div>
          )}

          {/* Progress Indicator */}
          <div className="flex items-center justify-between gap-3 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            <div className="flex items-center gap-2 flex-1">
              {[0, 1, 2].map((index) => (
                <div
                  key={index}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index < completedCount
                      ? "flex-1 bg-emerald-500 shadow-lg shadow-emerald-500/20"
                      : index === completedCount && questions[index]?.question
                      ? "flex-1 bg-blue-500/50 animate-pulse"
                      : "flex-1 bg-white/10"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
              {completedCount}/3 Complete
            </span>
          </div>

          {/* Questions Form */}
          <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            {questions.map((q, index) => {
              const isFocused = focusedIndex === index;
              const isComplete = q.question && q.answer;
              const isSelected = q.question !== "";
              
              return (
                <div 
                  key={index}
                  className={`bg-white/5 border rounded-xl p-5 transition-all duration-500 ${
                    isFocused 
                      ? "border-blue-500/40 shadow-lg shadow-blue-500/10 bg-white/10 -translate-y-0.5" 
                      : isComplete
                      ? "border-emerald-500/20 hover:border-emerald-500/40"
                      : "border-white/5 hover:border-white/10"
                  } ${isComplete ? "shadow-lg shadow-emerald-500/5" : ""}`}
                  onMouseEnter={() => setFocusedIndex(index)}
                  onMouseLeave={() => setFocusedIndex(null)}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold transition-all duration-300 ${
                      isComplete 
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20" 
                        : isSelected
                        ? "bg-blue-500/20 text-blue-400 border border-blue-500/20"
                        : "bg-white/5 text-slate-500 border border-white/5"
                    }`}>
                      {isComplete ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <label className="text-sm font-medium text-slate-300 flex-1">
                      Recovery Question {index + 1}
                    </label>
                    {isComplete && (
                      <div className="flex items-center gap-1.5 text-emerald-400 animate-in fade-in duration-300">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-xs font-medium">Answered</span>
                      </div>
                    )}
                  </div>

                  {/* Question Select */}
                  <div className="relative">
                    <select
                      className="w-full bg-white/5 text-white rounded-xl px-4 py-3 border border-white/5 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all duration-300 appearance-none cursor-pointer text-sm hover:bg-white/10"
                      value={q.question}
                      onChange={(e) =>
                        handleChange(index, "question", e.target.value)
                      }
                    >
                      <option value="" className="bg-[#111214]">Select Recovery Question</option>
                      {availableQuestions
                        .filter(
                          (question) =>
                            !questions.some(
                              (item, i) =>
                                i !== index && item.question === question
                            )
                        )
                        .map((question) => (
                          <option key={question} value={question} className="bg-[#111214] py-2">
                            {question}
                          </option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none transition-transform duration-300" />
                  </div>

                  {/* Answer Input */}
                  <div className="relative mt-3">
                    <input
                      type="text"
                      className={`w-full bg-white/5 text-white rounded-xl px-4 py-3 border transition-all duration-300 text-sm placeholder:text-slate-500 focus:outline-none ${
                        isFocused 
                          ? "border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 bg-white/10" 
                          : isComplete
                          ? "border-emerald-500/20 hover:border-emerald-500/40"
                          : "border-white/5 hover:border-white/10"
                      }`}
                      placeholder="Enter your answer..."
                      value={q.answer}
                      autoComplete="off"
                      spellCheck={false}
                      onChange={(e) =>
                        handleChange(index, "answer", e.target.value)
                      }
                      onFocus={() => setFocusedIndex(index)}
                    />
                    {q.answer && (
                      <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400 animate-in fade-in duration-300" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Security Tips */}
          <div className="mt-6 p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400 hover:bg-blue-500/10 transition-all duration-300">
            <div className="flex items-start gap-3">
              <div className="p-1.5 bg-blue-500/10 rounded-lg shrink-0">
                <HelpCircle className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-slate-300 font-medium mb-1">🔐 Security Tips</p>
                <ul className="text-xs text-slate-400 space-y-1.5">
                  <li className="flex items-start gap-2 hover:text-slate-300 transition-colors duration-200">
                    <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 shrink-0" />
                    Use answers that are memorable but not easily guessable
                  </li>
                  <li className="flex items-start gap-2 hover:text-slate-300 transition-colors duration-200">
                    <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 shrink-0" />
                    Answers are case-sensitive and stored securely
                  </li>
                  <li className="flex items-start gap-2 hover:text-slate-300 transition-colors duration-200">
                    <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 shrink-0" />
                    Choose questions only you would know the answers to
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            className={`w-full mt-6 flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl text-sm font-medium text-white transition-all duration-500 shadow-lg shadow-blue-500/25 ${
              isSubmitting 
                ? "opacity-70 cursor-not-allowed" 
                : "hover:from-blue-600 hover:to-blue-700 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0"
            } ${completedCount === 3 ? "animate-pulse shadow-emerald-500/10" : ""}`}
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                <span>Saving Recovery Questions...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Recovery Questions</span>
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${completedCount === 3 ? "group-hover:translate-x-1" : ""}`} />
              </>
            )}
          </button>

          {/* Completion Status */}
          {completedCount === 3 && !isSubmitting && (
            <div className="mt-4 text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-emerald-400 font-medium">All questions answered! Ready to save.</span>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-white/5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-3">
                <Shield className="w-3.5 h-3.5" />
                <span>Encrypted & Secure</span>
              </div>
              <div className="flex items-center gap-3">
                <Fingerprint className="w-3.5 h-3.5" />
                <span>End-to-end encrypted</span>
                <span className="w-px h-3 bg-white/5" />
                <span className="text-slate-600">v2.0</span>
              </div>
            </div>
          </div>

        </div>

        {/* Back to Dashboard */}
        <div className="mt-6 text-center animate-in fade-in duration-700 delay-500">
          <Link 
            to="/dashboard" 
            className="text-sm text-slate-500 hover:text-slate-300 transition-all duration-300 inline-flex items-center gap-1.5 group"
          >
            <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform duration-300" />
            Return to Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
}

export default RecoverySetup;