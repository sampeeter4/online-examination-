import React, { useState } from "react";
import API from "../services/api";

function Signup({ onToggleLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [idCardFront, setIdCardFront] = useState(null);
  const [idCardBack, setIdCardBack] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleImageChange = (e, side) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError(`Please upload an image file for ID card ${side}`);
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError(`Image size should be less than 5MB for ID card ${side}`);
        return;
      }
      if (side === 'front') {
        setIdCardFront(file);
      } else {
        setIdCardBack(file);
      }
      setError("");
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    // Validation
    if (!username || !password || !fullName || !email || !phoneNumber) {
      setError("All fields are required");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[0-9+\-\s()]+$/;
    if (!phoneRegex.test(phoneNumber)) {
      setError("Please enter a valid phone number");
      return;
    }

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('username', username);
      formData.append('password', password);
      formData.append('full_name', fullName);
      formData.append('email', email);
      formData.append('phone_number', phoneNumber);
      if (idCardFront) {
        formData.append('id_card_front', idCardFront);
      }
      if (idCardBack) {
        formData.append('id_card_back', idCardBack);
      }

      await API.post("signup/", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setMessage("Registration successful. You can now login.");
      setError("");
      setUsername("");
      setPassword("");
      setFullName("");
      setEmail("");
      setPhoneNumber("");
      setIdCardFront(null);
      setIdCardBack(null);
      // Reset file inputs
      const fileInputs = document.querySelectorAll('input[type="file"]');
      fileInputs.forEach(input => input.value = '');
    } catch (err) {
      const errorMessage = err.response?.data?.error || "Registration failed. Please try again.";
      setError(errorMessage);
      setMessage("");
    }
  };

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
  };

  // Left Panel - Signup Form
  const leftPanelStyle = {
    flex: "1",
    backgroundColor: "#1a1a1a",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px 80px",
    color: "#ffffff",
    overflowY: "auto",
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

  const fileInputStyle = {
    width: "100%",
    padding: "12px 0",
    fontSize: "14px",
    color: "#ffffff",
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "1px solid #4a4a4a",
    outline: "none",
    cursor: "pointer",
  };

  const fileInputLabelStyle = {
    display: "block",
    fontSize: "12px",
    color: "#b0b0b0",
    marginTop: "4px",
  };

  const registerButtonStyle = {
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
    marginTop: "8px",
    transition: "background-color 0.3s",
  };

  const messageStyle = {
    color: "#10b981",
    fontSize: "14px",
    marginBottom: "16px",
  };

  const errorStyle = {
    color: "#ef4444",
    fontSize: "14px",
    marginBottom: "16px",
  };

  const loginSectionStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    color: "#b0b0b0",
  };

  const loginButtonStyle = {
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
      {/* Left Panel - Signup Form */}
      <div style={leftPanelStyle}>
        <div style={formStyle}>
          <h1 style={titleStyle}>Sign up</h1>
          <p style={subtitleStyle}>Create your account</p>

          {message && <div style={messageStyle}>{message}</div>}
          {error && <div style={errorStyle}>{error}</div>}

          <form onSubmit={handleSignup}>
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
              <label style={labelStyle}>Full Name</label>
              <div style={inputContainerStyle}>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#8b5cf6")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "#4a4a4a")}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Email</label>
              <div style={inputContainerStyle}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#8b5cf6")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "#4a4a4a")}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Phone Number</label>
              <div style={inputContainerStyle}>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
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

            <div>
              <label style={labelStyle}>ID Card Front Side</label>
              <div style={inputContainerStyle}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, 'front')}
                  style={fileInputStyle}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#8b5cf6")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "#4a4a4a")}
                />
                <span style={fileInputLabelStyle}>
                  {idCardFront ? idCardFront.name : "Upload ID card front side (Max 5MB)"}
                </span>
              </div>
            </div>

            <div>
              <label style={labelStyle}>ID Card Back Side</label>
              <div style={inputContainerStyle}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, 'back')}
                  style={fileInputStyle}
                  onFocus={(e) => (e.target.style.borderBottomColor = "#8b5cf6")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "#4a4a4a")}
                />
                <span style={fileInputLabelStyle}>
                  {idCardBack ? idCardBack.name : "Upload ID card back side (Max 5MB)"}
                </span>
              </div>
            </div>

            <button
              type="submit"
              style={registerButtonStyle}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#7c3aed")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#8b5cf6")}
            >
              Register
            </button>
          </form>

          <div style={loginSectionStyle}>
            <span>Already have an account?</span>
            <button
              style={loginButtonStyle}
              onClick={onToggleLogin}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#3a3a3a")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#2a2a2a")}
            >
              Login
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
        <p style={welcomeSubtitleStyle}>Create an account to get started</p>
        
        <div style={illustrationContainerStyle}>
          <div style={{
            fontSize: "120px",
            opacity: 0.3,
            color: "#ffffff",
            textAlign: "center",
          }}>
            🎓
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
