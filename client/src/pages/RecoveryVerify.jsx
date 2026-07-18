import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function RecoveryVerify() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  const fetchQuestions = async () => {
    try {
      const { data } = await api.get(`/recovery/questions?email=${encodeURIComponent(email)}`);
      setQuestions(data.questions || []);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const handleAnswerChange = (q, value) => {
    setAnswers((s) => ({ ...s, [q]: value }));
  };

  const handleVerify = async () => {
    try {
      const payload = {
        email,
        answers: questions.map((q) => ({ question: q.question, answer: answers[q.question] || "" })),
      };

      const { data } = await api.post("/recovery/verify", payload);

      if (data.token) {
        localStorage.setItem("token", data.token);
        alert("Recovery successful — logged in.");
        navigate("/dashboard");
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-slate-900 rounded-2xl p-8 w-[720px] shadow-lg">
        <h2 className="text-white text-2xl mb-4">Recover Account (Lost Device)</h2>

        {!questions.length ? (
          <div>
            <p className="text-gray-400 mb-2">Enter the email for the account you want to recover</p>
            <input className="form-control mb-3" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <button className="btn btn-primary" onClick={fetchQuestions}>Fetch Recovery Questions</button>
          </div>
        ) : (
          <div>
            {questions.map((q, i) => (
              <div key={i} className="mb-3">
                <label className="text-gray-200">{q.question}</label>
                <input className="form-control mt-1" onChange={(e)=>handleAnswerChange(q.question, e.target.value)} />
              </div>
            ))}

            <button className="btn btn-success mt-3" onClick={handleVerify}>Submit Answers</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default RecoveryVerify;
