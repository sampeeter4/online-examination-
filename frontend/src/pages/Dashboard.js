import React, { useState, useEffect } from "react";
import API from "../services/api";

function Dashboard({ onStartExam, onOpenProfile }) {
  const [userInfo, setUserInfo] = useState(null);
  const [examInfo, setExamInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch exam info
      const examInfoResponse = await API.get("exam-info/");
      setExamInfo(examInfoResponse.data);

      // Get username from token or localStorage
      const token = localStorage.getItem("access") || localStorage.getItem("token");
      if (token) {
        // Decode token to get username (basic decode, not verification)
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          setUserInfo({ username: payload.username || "Student" });
        } catch (e) {
          setUserInfo({ username: "Student" });
        }
      }
      
      setLoading(false);
    } catch (error) {
      console.error("Error loading dashboard:", error);
      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("access");
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
        window.location.href = "/";
      } else {
        setError("Failed to load dashboard. Please try again.");
      }
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    window.location.reload();
  };

  const handleStartExam = () => {
    if (onStartExam) {
      onStartExam();
    }
  };

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    padding: "40px 20px",
  };

  const headerStyle = {
    maxWidth: "1200px",
    margin: "0 auto 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "20px",
    borderBottom: "2px solid #e5e7eb",
  };

  const titleStyle = {
    fontSize: "32px",
    fontWeight: "700",
    color: "#111827",
    margin: 0,
  };

  const userInfoStyle = {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  };

  const usernameStyle = {
    fontSize: "16px",
    color: "#6b7280",
    fontWeight: "500",
  };

  const profileButtonStyle = {
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#111827",
    backgroundColor: "#e5e7eb",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  };

  const logoutButtonStyle = {
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#ffffff",
    backgroundColor: "#ef4444",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  };

  const contentStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const cardStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "40px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)",
    marginBottom: "30px",
  };

  const welcomeStyle = {
    fontSize: "28px",
    fontWeight: "600",
    color: "#111827",
    marginBottom: "12px",
  };

  const subtitleStyle = {
    fontSize: "16px",
    color: "#6b7280",
    marginBottom: "30px",
  };

  const examInfoCardStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)",
    border: "2px solid #8b5cf6",
  };

  const examTitleStyle = {
    fontSize: "24px",
    fontWeight: "600",
    color: "#111827",
    marginBottom: "20px",
  };

  const infoRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #e5e7eb",
  };

  const infoLabelStyle = {
    fontSize: "16px",
    color: "#6b7280",
    fontWeight: "500",
  };

  const infoValueStyle = {
    fontSize: "16px",
    color: "#111827",
    fontWeight: "600",
  };

  const startButtonStyle = {
    width: "100%",
    padding: "16px",
    fontSize: "18px",
    fontWeight: "600",
    color: "#ffffff",
    backgroundColor: "#8b5cf6",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "30px",
    transition: "background-color 0.3s",
  };

  const errorStyle = {
    color: "#ef4444",
    fontSize: "14px",
    marginBottom: "20px",
    textAlign: "center",
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ textAlign: "center", paddingTop: "100px" }}>
          <h2>Loading dashboard...</h2>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Online Examination System</h1>
        <div style={userInfoStyle}>
          <span style={usernameStyle}>
            Welcome, {userInfo?.username || "Student"}
          </span>
          <button
            style={profileButtonStyle}
            onClick={onOpenProfile}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#d1d5db")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#e5e7eb")}
          >
            Profile
          </button>
          <button
            style={logoutButtonStyle}
            onClick={handleLogout}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#dc2626")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#ef4444")}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={contentStyle}>
        {error && <div style={errorStyle}>{error}</div>}

        <div style={cardStyle}>
          <h2 style={welcomeStyle}>Welcome to Your Dashboard</h2>
          <p style={subtitleStyle}>
            Review the exam details below and click "Start Exam" when you're ready to begin.
          </p>
        </div>

        {examInfo && (
          <div style={examInfoCardStyle}>
            <h3 style={examTitleStyle}>📝 Exam Information</h3>
            
            <div style={infoRowStyle}>
              <span style={infoLabelStyle}>Total Questions:</span>
              <span style={infoValueStyle}>{examInfo.total_questions || 0}</span>
            </div>
            
            <div style={infoRowStyle}>
              <span style={infoLabelStyle}>Duration:</span>
              <span style={infoValueStyle}>
                {examInfo.duration_minutes || Math.floor((examInfo.duration_seconds || 0) / 60)} minutes
              </span>
            </div>
            
            <div style={{ ...infoRowStyle, borderBottom: "none", paddingTop: "20px" }}>
              <span style={infoLabelStyle}>Instructions:</span>
            </div>
            
            <ul style={{ margin: "10px 0", paddingLeft: "20px", color: "#6b7280" }}>
              <li style={{ marginBottom: "8px" }}>Read each question carefully before answering</li>
              <li style={{ marginBottom: "8px" }}>You can only select one answer per question</li>
              <li style={{ marginBottom: "8px" }}>The exam will auto-submit when time expires</li>
              <li style={{ marginBottom: "8px" }}>You can submit manually before time expires</li>
              <li style={{ marginBottom: "8px" }}>Once submitted, you cannot change your answers</li>
            </ul>

            <button
              style={startButtonStyle}
              onClick={handleStartExam}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#7c3aed")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#8b5cf6")}
            >
              🚀 Start Exam
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;

