import React, { useState } from "react";
import API from "../services/api";

function Login({ onToggleSignup }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await API.post("login/", {
        username: username,
        password: password,
      });

      console.log("Login response:", response.data);

      // Save JWT token
      if (response.data.access) {
        localStorage.setItem("token", response.data.access);
        localStorage.setItem("access", response.data.access);
      }
      if (response.data.refresh) {
        localStorage.setItem("refresh", response.data.refresh);
      }

      console.log("Token saved:", localStorage.getItem("access") ? "Yes" : "No");
      console.log("Full token:", localStorage.getItem("access"));

      // Small delay to ensure token is stored before redirect
      setTimeout(() => {
        // Call onLogin callback to update parent state
        if (window.onLoginCallback) {
          window.onLoginCallback();
        }
      }, 100);
    } catch (err) {
      console.error("Login error:", err);
      console.error("Error response:", err.response?.data);
      setError("Invalid username or password");
    }
  };

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
  };

  // Left Panel - Login Form
  const leftPanelStyle = {
    flex: "1",
    backgroundColor: "#1a1a1a",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px 80px",
    color: "#ffffff",
  };

  const titleStyle = {
    fontSize: "48px",
    fontWeight: "700",
    margin: "0 0 12px 0",
    color: "#ffffff",
  };

  const subtitleStyle = {
    fontSize: "16px",
    color: "#b0b0b0",
    margin: "0 0 48px 0",
  };

  const formStyle = {
    maxWidth: "400px",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    color: "#ffffff",
    marginBottom: "8px",
    fontWeight: "500",
  };

  const inputContainerStyle = {
    position: "relative",
    marginBottom: "24px",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 0",
    fontSize: "16px",
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "1px solid #4a4a4a",
    color: "#ffffff",
    outline: "none",
    transition: "border-color 0.3s",
  };

  const passwordToggleStyle = {
    position: "absolute",
    right: "0",
    top: "12px",
    cursor: "pointer",
    color: "#b0b0b0",
    fontSize: "20px",
    userSelect: "none",
  };

  const forgotPasswordStyle = {
    color: "#ffffff",
    fontSize: "14px",
    textDecoration: "none",
    marginBottom: "32px",
    display: "inline-block",
    cursor: "pointer",
  };

  const loginButtonStyle = {
    width: "100%",
    padding: "14px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#ffffff",
    backgroundColor: "#8b5cf6",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "32px",
    transition: "background-color 0.3s",
  };

  const signupSectionStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    color: "#b0b0b0",
  };

  const signupButtonStyle = {
    padding: "8px 20px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#ffffff",
    backgroundColor: "#2a2a2a",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  };

  const errorStyle = {
    color: "#ef4444",
    fontSize: "14px",
    marginBottom: "16px",
  };

  // Right Panel - Welcome Section
  const rightPanelStyle = {
    flex: "1",
    backgroundColor: "#8b5cf6",
    background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px 80px",
    overflow: "hidden",
  };

  const blobStyle1 = {
    position: "absolute",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.1)",
    top: "-100px",
    right: "-100px",
    filter: "blur(60px)",
  };

  const blobStyle2 = {
    position: "absolute",
    width: "250px",
    height: "250px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.15)",
    bottom: "-50px",
    left: "-50px",
    filter: "blur(50px)",
  };

  const blobStyle3 = {
    position: "absolute",
    width: "200px",
    height: "200px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.08)",
    top: "50%",
    right: "20%",
    filter: "blur(40px)",
  };

  const welcomeTitleStyle = {
    fontSize: "48px",
    fontWeight: "700",
    margin: "0 0 12px 0",
    color: "#ffffff",
    lineHeight: "1.2",
    position: "relative",
    zIndex: 1,
  };

  const welcomeSubtitleStyle = {
    fontSize: "16px",
    color: "rgba(255, 255, 255, 0.9)",
    margin: "0 0 60px 0",
    position: "relative",
    zIndex: 1,
  };

  const illustrationContainerStyle = {
    position: "relative",
    zIndex: 1,
    marginTop: "40px",
  };

  return (
    <div style={containerStyle}>
      {/* Left Panel - Login Form */}
      <div style={leftPanelStyle}>
        <div style={formStyle}>
          <h1 style={titleStyle}>Login</h1>
          <p style={subtitleStyle}>Enter your account details</p>

          {error && <div style={errorStyle}>{error}</div>}

          <form onSubmit={handleLogin}>
            <div>
              <label style={labelStyle}>Username</label>
              <div style={inputContainerStyle}>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#8b5cf6")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "#4a4a4a")}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Password</label>
              <div style={inputContainerStyle}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#8b5cf6")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "#4a4a4a")}
                />
                <span
                  style={passwordToggleStyle}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </span>
              </div>
            </div>

            <button
              type="button"
              style={{
                ...forgotPasswordStyle,
                background: "none",
                border: "none",
                padding: 0,
              }}
              onClick={() => {
                alert("Please contact your administrator to reset your password.");
              }}
            >
              Forgot Password?
            </button>

            <button
              type="submit"
              style={loginButtonStyle}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#7c3aed")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#8b5cf6")}
            >
              Login
            </button>
          </form>

          <div style={signupSectionStyle}>
            <span>Don't have an account?</span>
            <button
              style={signupButtonStyle}
              onClick={onToggleSignup}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#3a3a3a")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#2a2a2a")}
            >
              Sign up
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel - Welcome Section */}
      <div style={rightPanelStyle}>
        <div style={blobStyle1}></div>
        <div style={blobStyle2}></div>
        <div style={blobStyle3}></div>
        
        <h1 style={welcomeTitleStyle}>
          Welcome to<br />student portal
        </h1>
        <p style={welcomeSubtitleStyle}>Login to access your account</p>
        
        <div style={illustrationContainerStyle}>
          {/* Simple illustration using CSS/Unicode - can be replaced with SVG later */}
          <div style={{
            fontSize: "120px",
            opacity: 0.3,
            color: "#ffffff",
            textAlign: "center",
          }}>
            📚
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
