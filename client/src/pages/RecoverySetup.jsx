import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function RecoverySetup() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([
    { question: "", answer: "" },
    { question: "", answer: "" },
    { question: "", answer: "" },
  ]);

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
  };

  const handleSubmit = async () => {
    // Empty validation
    if (
      questions.some(
        (q) => q.question.trim() === "" || q.answer.trim() === ""
      )
    ) {
      alert("Please answer all recovery questions.");
      return;
    }

    // Duplicate validation
    const selectedQuestions = questions.map((q) => q.question);

    if (new Set(selectedQuestions).size !== selectedQuestions.length) {
      alert("Please select three different recovery questions.");
      return;
    }

    try {
  const token = localStorage.getItem("token");

  console.log("Questions being sent:", questions);
  console.log("Recovered Token:", token);
  console.log("Token Type:", typeof token);

  const res = await axios.post(
    "http://localhost:5000/api/recovery/setup",
    { questions },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log(res.data);

  if (res.data.success) {
    alert("Recovery questions saved successfully!");
    navigate("/dashboard");
  }
} catch (err) {
  console.error(err);
  alert(err.response?.data?.message || "Something went wrong");
}
  };
  const token = localStorage.getItem("token");
console.log("Token:", token);
  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="mb-4 text-center">
          🔒 Setup Recovery Questions
        </h2>

        <p className="text-muted text-center">
          Choose three unique recovery questions and provide answers.
          These will help recover your account if you lose access.
        </p>

        {questions.map((q, index) => (
          <div key={index} className="mb-4">

            <label className="form-label fw-bold">
              Recovery Question {index + 1}
            </label>

            <select
              className="form-select"
              value={q.question}
              onChange={(e) =>
                handleChange(index, "question", e.target.value)
              }
            >
              <option value="">Select Recovery Question</option>

              {availableQuestions
                .filter(
                  (question) =>
                    !questions.some(
                      (item, i) =>
                        i !== index && item.question === question
                    )
                )
                .map((question) => (
                  <option key={question} value={question}>
                    {question}
                  </option>
                ))}
            </select>

            <input
              type="text"
              className="form-control mt-2"
              placeholder="Enter Your Answer"
              value={q.answer}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) =>
                handleChange(index, "answer", e.target.value)
              }
            />
          </div>
        ))}

        <button
          className="btn btn-primary w-100"
          onClick={handleSubmit}
        >
          Save Recovery Questions
        </button>

      </div>

    </div>
  );
}

export default RecoverySetup;