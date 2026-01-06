import React, { useEffect, useState, useCallback } from "react";
import API from "../services/api";

function Exam() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Initialize exam: Fetch exam info and questions
  useEffect(() => {
    initializeExam();
  }, []);

  const initializeExam = async () => {
    try {
      setLoading(true);
      
      // Check if token exists
      const token = localStorage.getItem("access") || localStorage.getItem("token");
      if (!token) {
        alert("Please login to continue.");
        localStorage.removeItem("access");
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
        window.location.href = "/";
        return;
      }
      
      // Fetch exam duration and question count
      const examInfoResponse = await API.get("exam-info/");
      const examDuration = examInfoResponse.data.duration_seconds || 3600;
      setTimeLeft(examDuration);

      // Fetch questions
      const questionsResponse = await API.get("questions/");
      setQuestions(questionsResponse.data);
      
      setLoading(false);
    } catch (error) {
      console.error("Error initializing exam:", error);
      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("access");
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
        window.location.href = "/";
      } else {
        alert("Failed to load exam. Please try again.");
      }
      setLoading(false);
    }
  };

  // 🔹 Submit exam (manual + auto submit)
  const submitExam = useCallback(async () => {
    if (submitted) return;
    setSubmitted(true);

    const payload = {
      answers: answers, // Format: {question_id: "A"}
    };

    try {
      const response = await API.post("submit/", payload);
      
      // Store result
      setResult({
        score: response.data.score,
        total: response.data.total,
        percentage: response.data.percentage,
        resultId: response.data.result_id
      });

    } catch (error) {
      console.error("Submission error:", error);
      const errorMessage = error.response?.data?.error || error.message || "Error submitting exam. Please try again.";
      alert(errorMessage);
      setSubmitted(false);
    }
  }, [answers, submitted]);

  // 🔹 Timer with auto-submit
  useEffect(() => {
    if (submitted || loading || timeLeft <= 0) {
      if (timeLeft <= 0 && !submitted && !loading) {
        submitExam();
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, submitted, loading, submitExam]);

  // 🔹 Handle option selection (supports single and multiple answers)
  const handleChange = (qid, option, isMultiple) => {
    if (submitted) return;

    if (isMultiple) {
      const current = answers[qid] || [];
      const exists = current.includes(option);
      const updated = exists
        ? current.filter((o) => o !== option)
        : [...current, option];
      setAnswers({ ...answers, [qid]: updated });
    } else {
      setAnswers({ ...answers, [qid]: option });
    }
  };

  // 🔹 Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // 🔹 Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>Loading exam...</h2>
      </div>
    );
  }

  // Show result if exam is submitted
  if (result) {
    return (
      <div style={{ width: "600px", margin: "50px auto", textAlign: "center" }}>
        <h2>Exam Results</h2>
        <div style={{ 
          border: "2px solid #4CAF50", 
          borderRadius: "10px", 
          padding: "30px",
          backgroundColor: "#f9f9f9"
        }}>
          <h3 style={{ color: "#4CAF50" }}>Your Score</h3>
          <div style={{ fontSize: "48px", fontWeight: "bold", margin: "20px 0" }}>
            {result.score} / {result.total}
          </div>
          <div style={{ fontSize: "24px", margin: "20px 0" }}>
            Percentage: {result.percentage.toFixed(2)}%
          </div>
          <div style={{ marginTop: "30px" }}>
            <button 
              onClick={handleLogout}
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                backgroundColor: "#2196F3",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "700px", margin: "20px auto", padding: "20px" }}>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginBottom: "20px",
        padding: "10px",
        backgroundColor: "#f0f0f0",
        borderRadius: "5px"
      }}>
        <h2>Online Examination</h2>
        <div style={{ 
          fontSize: "24px", 
          fontWeight: "bold",
          color: timeLeft < 60 ? "#f44336" : "#2196F3"
        }}>
          ⏱ {formatTime(timeLeft)}
        </div>
      </div>

      {questions.length === 0 ? (
        <p>No questions available.</p>
      ) : (
        <>
          {questions.map((q, index) => (
            <div 
              key={q.id} 
              style={{ 
                marginBottom: "30px",
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                backgroundColor: "#fff"
              }}
            >
              <p style={{ fontSize: "18px", marginBottom: "15px" }}>
                <b>{index + 1}. {q.question}</b>
              </p>

              {["a", "b", "c", "d"].map((opt) => {
                const upper = opt.toUpperCase();
                const isMultiple = q.is_multiple;
                const value = answers[q.id] || (isMultiple ? [] : "");
                const isChecked = isMultiple
                  ? Array.isArray(value) && value.includes(upper)
                  : value === upper;

                return (
                  <label 
                    key={opt} 
                    style={{ 
                      display: "block",
                      padding: "10px",
                      margin: "5px 0",
                      cursor: submitted ? "not-allowed" : "pointer",
                      backgroundColor: isChecked ? "#e3f2fd" : "#fafafa",
                      borderRadius: "5px",
                      border: isChecked ? "2px solid #2196F3" : "1px solid #ddd"
                    }}
                  >
                    <input
                      type={isMultiple ? "checkbox" : "radio"}
                      name={`q${q.id}`}
                      value={upper}
                      checked={isChecked}
                      onChange={() => handleChange(q.id, upper, isMultiple)}
                      disabled={submitted}
                      style={{ marginRight: "10px" }}
                    />
                    <strong>{upper}. </strong>
                    {q[`option_${opt}`]}
                  </label>
                );
              })}
            </div>
          ))}

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <button 
              onClick={submitExam} 
              disabled={submitted}
              style={{
                padding: "12px 30px",
                fontSize: "18px",
                backgroundColor: submitted ? "#ccc" : "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: submitted ? "not-allowed" : "pointer"
              }}
            >
              {submitted ? "Submitting..." : "Submit Exam"}
            </button>
          </div>

          <div style={{ marginTop: "20px", textAlign: "center", color: "#666" }}>
            <p>Answered: {Object.keys(answers).length} / {questions.length}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default Exam;
