import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../utils/api";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [counts, setCounts] = useState({});

  useEffect(() => {
    API.get("/questions/categories")
      .then((res) => {
        const map = {};
        res.data.forEach((row) => {
          map[row.category] = row.count;
        });
        setCounts(map);
      })
      .catch(() => toast.error("Failed to load question counts."));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.info("Logged out successfully.");
    navigate("/login");
  };

  const topics = [
    { title: "Data Structures", icon: "🧱" },
    { title: "Algorithms", icon: "⚙️" },
    { title: "System Design", icon: "🏗️" },
    { title: "JavaScript", icon: "🟨" },
    { title: "React", icon: "⚛️" },
    { title: "Node.js", icon: "🟩" },
    { title: "SQL / Databases", icon: "🗄️" },
    { title: "HR / Behavioral", icon: "🤝" },
  ];

  return (
    <div className="dashboard-wrapper">
      <nav className="navbar">
        <div className="navbar-brand">INTERVIEW PREPARATION</div>
        <div className="navbar-user">
          <span>👤 {user.name || "User"}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="welcome-section">
          <h2>Welcome back, {user.name}! 👋</h2>
          <p>Continue your preparation journey. Choose a topic to get started.</p>
        </div>

        <div className="topics-grid">
          {topics.map((topic, idx) => (
            <div className="topic-card" key={idx}>
              <div className="topic-icon">{topic.icon}</div>
              <div className="topic-info">
                <h3>{topic.title}</h3>
                <span>{counts[topic.title] != null ? `${counts[topic.title]} Questions` : "Loading..."}</span>
              </div>
              <button className="start-btn" onClick={() => navigate(`/topic/${encodeURIComponent(topic.title)}`)}>
                Start →
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
