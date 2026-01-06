import React, { useEffect, useState } from "react";
import API from "../services/api";

function Profile({ onBack }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await API.get("profile/");
      setProfile(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Error loading profile:", err);
      if (err.response?.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("access");
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
        window.location.href = "/";
      } else {
        setError("Failed to load profile. Please try again.");
      }
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    window.location.href = "/";
  };

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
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

  const headerActionsStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  };

  const backButtonStyle = {
    padding: "8px 16px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#111827",
    backgroundColor: "#e5e7eb",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  };

  const logoutButtonStyle = {
    padding: "8px 16px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#ffffff",
    backgroundColor: "#ef4444",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  };

  const contentStyle = {
    maxWidth: "800px",
    margin: "0 auto",
  };

  const cardStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "32px",
    boxShadow:
      "0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)",
  };

  const sectionTitleStyle = {
    fontSize: "22px",
    fontWeight: "600",
    color: "#111827",
    marginBottom: "16px",
  };

  const fieldRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #e5e7eb",
  };

  const fieldLabelStyle = {
    fontSize: "15px",
    color: "#6b7280",
    fontWeight: "500",
  };

  const fieldValueStyle = {
    fontSize: "15px",
    color: "#111827",
    fontWeight: "600",
  };

  const imageGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginTop: "12px",
  };

  const imageCardStyle = {
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    backgroundColor: "#f9fafb",
    padding: "12px",
    textAlign: "center",
  };

  const imageLabelStyle = {
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "8px",
  };

  const imageStyle = {
    maxWidth: "100%",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
  };

  const placeholderStyle = {
    fontSize: "13px",
    color: "#9ca3af",
  };

  const errorStyle = {
    color: "#ef4444",
    fontSize: "14px",
    marginBottom: "16px",
    textAlign: "center",
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{ textAlign: "center", paddingTop: "100px" }}>
          <h2>Loading profile...</h2>
        </div>
      </div>
    );
  }

  const backendBaseUrl = "http://127.0.0.1:8000";
  const frontUrl =
    profile?.id_card_front && `${backendBaseUrl}${profile.id_card_front}`;
  const backUrl =
    profile?.id_card_back && `${backendBaseUrl}${profile.id_card_back}`;

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Student Profile</h1>
        <div style={headerActionsStyle}>
          <button
            style={backButtonStyle}
            onClick={onBack}
          >
            ← Back to Dashboard
          </button>
          <button
            style={logoutButtonStyle}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={contentStyle}>
        {error && <div style={errorStyle}>{error}</div>}

        <div style={cardStyle}>
          <h2 style={sectionTitleStyle}>Basic Information</h2>

          <div style={fieldRowStyle}>
            <span style={fieldLabelStyle}>Username</span>
            <span style={fieldValueStyle}>
              {profile?.username || "—"}
            </span>
          </div>

          <div style={fieldRowStyle}>
            <span style={fieldLabelStyle}>Full Name</span>
            <span style={fieldValueStyle}>
              {profile?.full_name || "—"}
            </span>
          </div>

          <div style={fieldRowStyle}>
            <span style={fieldLabelStyle}>Email</span>
            <span style={fieldValueStyle}>
              {profile?.email || "—"}
            </span>
          </div>

          <div style={{ ...fieldRowStyle, borderBottom: "none" }}>
            <span style={fieldLabelStyle}>Phone Number</span>
            <span style={fieldValueStyle}>
              {profile?.phone_number || "—"}
            </span>
          </div>

          <h2 style={{ ...sectionTitleStyle, marginTop: "32px" }}>
            ID Card Images
          </h2>

          <div style={imageGridStyle}>
            <div style={imageCardStyle}>
              <div style={imageLabelStyle}>Front Side</div>
              {frontUrl ? (
                <a href={frontUrl} target="_blank" rel="noreferrer">
                  <img src={frontUrl} alt="ID Front" style={imageStyle} />
                </a>
              ) : (
                <div style={placeholderStyle}>No front image uploaded</div>
              )}
            </div>

            <div style={imageCardStyle}>
              <div style={imageLabelStyle}>Back Side</div>
              {backUrl ? (
                <a href={backUrl} target="_blank" rel="noreferrer">
                  <img src={backUrl} alt="ID Back" style={imageStyle} />
                </a>
              ) : (
                <div style={placeholderStyle}>No back image uploaded</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;



