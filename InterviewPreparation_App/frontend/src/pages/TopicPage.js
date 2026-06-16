import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../utils/api";
import "./TopicPage.css";

const TopicPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const decodedCategory = decodeURIComponent(category);

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const res = await API.get(`/questions?category=${encodeURIComponent(decodedCategory)}`);
        setQuestions(res.data);
      } catch (err) {
        toast.error("Failed to load questions.");
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [decodedCategory]);

  const filtered = filter === "All" ? questions : questions.filter((q) => q.difficulty === filter);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <div className="topic-wrapper">
      <header className="topic-header">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back
        </button>
        <div className="topic-title-area">
          <h1>{decodedCategory}</h1>
          <span className="topic-count">{questions.length} Questions</span>
        </div>
      </header>

      <div className="topic-body">
        <div className="filter-bar">
          {["All", "Easy", "Medium", "Hard"].map((d) => (
            <button
              key={d}
              className={`filter-btn ${filter === d ? "active" : ""} ${d.toLowerCase()}`}
              onClick={() => setFilter(d)}
            >
              {d}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="topic-loading">Loading questions...</div>
        ) : filtered.length === 0 ? (
          <div className="topic-empty">
            {questions.length === 0
              ? "No questions have been added for this topic yet."
              : `No ${filter} questions found.`}
          </div>
        ) : (
          <div className="questions-list">
            {filtered.map((q, idx) => (
              <div key={q.id} className={`question-item ${openId === q.id ? "open" : ""}`}>
                <button className="question-toggle" onClick={() => toggle(q.id)}>
                  <div className="question-left">
                    <span className="q-index">Q{idx + 1}</span>
                    <span className="q-text">{q.question}</span>
                  </div>
                  <div className="question-right">
                    <span className={`diff-badge ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                    <span className="chevron">{openId === q.id ? "▲" : "▼"}</span>
                  </div>
                </button>
                {openId === q.id && (
                  <div className="answer-panel">
                    <p>{q.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!loading && questions.length >= 4 && (
          <div className="take-test-bar">
            <div className="take-test-info">
              <span>✅ Done reading? Test your knowledge!</span>
              <p>10 multiple-choice questions · Instant results</p>
            </div>
            <button className="take-test-btn" onClick={() => navigate(`/test/${encodeURIComponent(decodedCategory)}`)}>
              Take Test →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicPage;
