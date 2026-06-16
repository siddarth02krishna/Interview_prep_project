import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../utils/api";
import "./SuperAdminDashboard.css";

const EMPTY_FORM = { question: "", answer: "", category: "", difficulty: "Medium" };

const SuperAdminDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [stats, setStats] = useState({ totalUsers: 0, totalLogins: 0, todayLogins: 0 });
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, logsRes, questionsRes] = await Promise.all([
        API.get("/admin/stats"),
        API.get("/admin/users"),
        API.get("/admin/login-logs"),
        API.get("/admin/questions"),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setLogs(logsRes.data);
      setQuestions(questionsRes.data);
    } catch (err) {
      toast.error("Failed to fetch admin data.");
    } finally {
      setLoading(false);
    }
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setShowForm(true);
  };

  const openEditForm = (q) => {
    setEditingId(q.id);
    setFormData({ question: q.question, answer: q.answer, category: q.category, difficulty: q.difficulty });
    setShowForm(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      if (editingId) {
        const res = await API.put(`/admin/questions/${editingId}`, formData);
        setQuestions((prev) => prev.map((q) => (q.id === editingId ? res.data : q)));
        toast.success("Question updated.");
      } else {
        const res = await API.post("/admin/questions", formData);
        setQuestions((prev) => [res.data, ...prev]);
        toast.success("Question added.");
      }
      setShowForm(false);
      setFormData(EMPTY_FORM);
      setEditingId(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save question.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this question?")) return;
    try {
      await API.delete(`/admin/questions/${id}`);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
      toast.success("Question deleted.");
    } catch (err) {
      toast.error("Failed to delete question.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.info("Logged out successfully.");
    navigate("/login");
  };

  const formatDate = (dateStr) => new Date(dateStr).toLocaleString();

  return (
    <div className="admin-wrapper">
      <nav className="admin-navbar">
        <div className="admin-brand">
          <span className="admin-badge">SUPERADMIN</span>
          INTERVIEW PREPARATION
        </div>
        <div className="admin-nav-right">
          <span>🔐 {user.name}</span>
          <button className="admin-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="admin-container">
        <aside className="admin-sidebar">
          <ul>
            <li className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")}>
              📊 Overview
            </li>
            <li className={activeTab === "users" ? "active" : ""} onClick={() => setActiveTab("users")}>
              👥 Users
            </li>
            <li className={activeTab === "logs" ? "active" : ""} onClick={() => setActiveTab("logs")}>
              📋 Login Logs
            </li>
            <li className={activeTab === "questions" ? "active" : ""} onClick={() => setActiveTab("questions")}>
              ❓ Questions
            </li>
          </ul>
        </aside>

        <main className="admin-main">
          {loading ? (
            <div className="loading">Loading data...</div>
          ) : (
            <>
              {activeTab === "overview" && (
                <div>
                  <h2>Dashboard Overview</h2>
                  <div className="stats-grid">
                    <div className="stat-card blue">
                      <div className="stat-number">{stats.totalUsers}</div>
                      <div className="stat-label">Total Users</div>
                    </div>
                    <div className="stat-card green">
                      <div className="stat-number">{stats.totalLogins}</div>
                      <div className="stat-label">Total Logins</div>
                    </div>
                    <div className="stat-card orange">
                      <div className="stat-number">{stats.todayLogins}</div>
                      <div className="stat-label">Today's Logins</div>
                    </div>
                  </div>
                  <div className="recent-section">
                    <h3>Recent Login Activity</h3>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>IP Address</th>
                          <th>Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {logs.slice(0, 10).map((log) => (
                          <tr key={log.id}>
                            <td>{log.name}</td>
                            <td>{log.email}</td>
                            <td>
                              <span className={`role-badge ${log.role}`}>{log.role}</span>
                            </td>
                            <td>{log.ip_address}</td>
                            <td>{formatDate(log.logged_in_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "users" && (
                <div>
                  <h2>Registered Users</h2>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Registered On</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u, idx) => (
                        <tr key={u.id}>
                          <td>{idx + 1}</td>
                          <td>{u.name}</td>
                          <td>{u.email}</td>
                          <td>
                            <span className={`role-badge ${u.role}`}>{u.role}</span>
                          </td>
                          <td>{formatDate(u.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "logs" && (
                <div>
                  <h2>Login Logs</h2>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>IP Address</th>
                        <th>Logged In At</th>
                      </tr>
                    </thead>
                    <tbody>
                      {logs.map((log, idx) => (
                        <tr key={log.id}>
                          <td>{idx + 1}</td>
                          <td>{log.name}</td>
                          <td>{log.email}</td>
                          <td>
                            <span className={`role-badge ${log.role}`}>{log.role}</span>
                          </td>
                          <td>{log.ip_address}</td>
                          <td>{formatDate(log.logged_in_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {activeTab === "questions" && (
                <div>
                  <div className="questions-header">
                    <h2>Interview Questions</h2>
                    <button className="add-question-btn" onClick={openAddForm}>
                      + Add Question
                    </button>
                  </div>

                  {showForm && (
                    <div className="question-form-card">
                      <h3>{editingId ? "Edit Question" : "Add New Question"}</h3>
                      <form onSubmit={handleFormSubmit} className="question-form">
                        <div className="form-row">
                          <label>Category</label>
                          <input
                            type="text"
                            placeholder="e.g. JavaScript, React, Node.js"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            required
                          />
                        </div>
                        <div className="form-row">
                          <label>Difficulty</label>
                          <select
                            value={formData.difficulty}
                            onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                          >
                            <option>Easy</option>
                            <option>Medium</option>
                            <option>Hard</option>
                          </select>
                        </div>
                        <div className="form-row">
                          <label>Question</label>
                          <textarea
                            placeholder="Enter the interview question..."
                            value={formData.question}
                            onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                            rows={3}
                            required
                          />
                        </div>
                        <div className="form-row">
                          <label>Answer</label>
                          <textarea
                            placeholder="Enter the answer..."
                            value={formData.answer}
                            onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                            rows={4}
                            required
                          />
                        </div>
                        <div className="form-actions">
                          <button type="submit" className="btn-save" disabled={formLoading}>
                            {formLoading ? "Saving..." : editingId ? "Update" : "Save"}
                          </button>
                          <button type="button" className="btn-cancel" onClick={() => setShowForm(false)}>
                            Cancel
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Category</th>
                        <th>Difficulty</th>
                        <th>Question</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {questions.length === 0 ? (
                        <tr>
                          <td colSpan={5} style={{ textAlign: "center", color: "#888" }}>
                            No questions yet. Click "+ Add Question" to get started.
                          </td>
                        </tr>
                      ) : (
                        questions.map((q, idx) => (
                          <tr key={q.id}>
                            <td>{idx + 1}</td>
                            <td>
                              <span className="category-tag">{q.category}</span>
                            </td>
                            <td>
                              <span className={`difficulty-badge ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                            </td>
                            <td className="question-text">{q.question}</td>
                            <td>
                              <button className="btn-edit" onClick={() => openEditForm(q)}>
                                Edit
                              </button>
                              <button className="btn-delete" onClick={() => handleDelete(q.id)}>
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
