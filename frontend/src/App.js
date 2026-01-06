import React, { useState, useEffect } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Exam from "./pages/Exam";
import Profile from "./pages/Profile";

function App() {
  const [showLogin, setShowLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!(localStorage.getItem("token") || localStorage.getItem("access"))
  );
  const [view, setView] = useState("dashboard"); // 'dashboard' | 'exam' | 'profile'

  // Set up global callback for login
  useEffect(() => {
    window.onLoginCallback = () => {
      setIsLoggedIn(true);
      setView("dashboard");
    };
    return () => {
      delete window.onLoginCallback;
    };
  }, []);

  if (isLoggedIn) {
    if (view === "exam") {
      return <Exam />;
    }
    if (view === "profile") {
      return <Profile onBack={() => setView("dashboard")} />;
    }
    return (
      <Dashboard
        onStartExam={() => setView("exam")}
        onOpenProfile={() => setView("profile")}
      />
    );
  }

  return (
    <div>
      {showLogin ? (
        <Login
          onLogin={() => {
            setIsLoggedIn(true);
            setView("dashboard");
          }}
          onToggleSignup={() => setShowLogin(false)}
        />
      ) : (
        <Signup onToggleLogin={() => setShowLogin(true)} />
      )}
    </div>
  );
}

export default App;
