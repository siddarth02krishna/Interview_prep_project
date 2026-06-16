import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../utils/api";
import "./TestPage.css";

const TestPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const decodedCategory = decodeURIComponent(category);

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null); // chosen option text
  const [answers, setAnswers] = useState([]); // {question, chosen, correct, isCorrect}
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false); // submitted current question
  const [finished, setFinished] = useState(false); // test complete

  useEffect(() => {
    const fetchTest = async () => {
      setLoading(true);
      try {
        const res = await API.get(`/questions/test/${encodeURIComponent(decodedCategory)}`);
        setQuestions(res.data);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load test.");
      } finally {
        setLoading(false);
      }
    };
    fetchTest();
  }, [decodedCategory]);

  const q = questions[current];
  const score = answers.filter((a) => a.isCorrect).length;

  const handleSelect = (option) => {
    if (submitted) return;
    setSelected(option);
  };

  const handleSubmit = () => {
    if (!selected) {
      toast.warn("Please select an answer.");
      return;
    }
    const isCorrect = selected === q.correctAnswer;
    setAnswers((prev) => [
      ...prev,
      {
        question: q.question,
        chosen: selected,
        correct: q.correctAnswer,
        isCorrect,
      },
    ]);
    setSubmitted(true);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setSubmitted(false);
    }
  };

  const handleRetake = () => {
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setSubmitted(false);
    setFinished(false);
    setLoading(true);
    API.get(`/questions/test/${encodeURIComponent(decodedCategory)}`)
      .then((res) => {
        setQuestions(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to reload test.");
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <div className="test-wrapper">
        <div className="test-loading">Loading test questions...</div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="test-wrapper">
        <div className="test-loading">No questions available for this test.</div>
      </div>
    );
  }

  // ── Results Screen ──
  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const grade = pct >= 80 ? "Excellent" : pct >= 60 ? "Good" : pct >= 40 ? "Fair" : "Needs Improvement";
    const gradeClass = pct >= 80 ? "excellent" : pct >= 60 ? "good" : pct >= 40 ? "fair" : "poor";

    return (
      <div className="test-wrapper">
        <header className="test-header">
          <button className="back-btn" onClick={() => navigate(`/topic/${encodeURIComponent(decodedCategory)}`)}>
            ← Back to Course
          </button>
          <div className="test-title-area">
            <h1>{decodedCategory}</h1>
            <span>MCQ Test Results</span>
          </div>
        </header>

        <div className="result-body">
          <div className={`score-card ${gradeClass}`}>
            <div className="score-circle">
              <span className="score-num">{score}</span>
              <span className="score-total">/ {questions.length}</span>
            </div>
            <div className="score-pct">{pct}%</div>
            <div className="score-grade">{grade}</div>
          </div>

          <div className="result-actions">
            <button className="btn-retake" onClick={handleRetake}>
              Retake Test
            </button>
            <button
              className="btn-back-course"
              onClick={() => navigate(`/topic/${encodeURIComponent(decodedCategory)}`)}
            >
              Back to Course
            </button>
            <button className="btn-dashboard" onClick={() => navigate("/dashboard")}>
              Dashboard
            </button>
          </div>

          <h3 className="review-title">Review Answers</h3>
          <div className="review-list">
            {answers.map((a, idx) => (
              <div key={idx} className={`review-item ${a.isCorrect ? "correct" : "wrong"}`}>
                <div className="review-q">
                  <span className="review-badge">{a.isCorrect ? "✓" : "✗"}</span>
                  <span>
                    Q{idx + 1}: {a.question}
                  </span>
                </div>
                {!a.isCorrect && (
                  <div className="review-answers">
                    <div className="your-ans">
                      Your answer: <strong>{a.chosen}</strong>
                    </div>
                    <div className="correct-ans">
                      Correct answer: <strong>{a.correct}</strong>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── Question Screen ──
  return (
    <div className="test-wrapper">
      <header className="test-header">
        <button className="back-btn" onClick={() => navigate(`/topic/${encodeURIComponent(decodedCategory)}`)}>
          ← Back to Course
        </button>
        <div className="test-title-area">
          <h1>{decodedCategory}</h1>
          <span>MCQ Test</span>
        </div>
      </header>

      <div className="test-body">
        {/* Progress Bar */}
        <div className="progress-row">
          <span className="progress-label">
            Question {current + 1} of {questions.length}
          </span>
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
          </div>
          <span className={`diff-badge ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
        </div>

        {/* Question Card */}
        <div className="question-card">
          <p className="question-text">
            Q{current + 1}. {q.question}
          </p>

          <div className="options-list">
            {q.options.map((opt, i) => {
              let cls = "option-btn";
              if (submitted) {
                if (opt === q.correctAnswer) cls += " correct";
                else if (opt === selected) cls += " wrong";
                else cls += " disabled";
              } else if (opt === selected) {
                cls += " selected";
              }
              return (
                <button key={i} className={cls} onClick={() => handleSelect(opt)} disabled={submitted}>
                  <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                  <span className="opt-text">{opt}</span>
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className={`feedback ${selected === q.correctAnswer ? "feedback-correct" : "feedback-wrong"}`}>
              {selected === q.correctAnswer ? "✓ Correct!" : `✗ Incorrect. Correct answer: "${q.correctAnswer}"`}
            </div>
          )}
        </div>

        <div className="test-nav">
          {!submitted ? (
            <button className="btn-submit-ans" onClick={handleSubmit} disabled={!selected}>
              Submit Answer
            </button>
          ) : (
            <button className="btn-next" onClick={handleNext}>
              {current + 1 >= questions.length ? "View Results →" : "Next Question →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestPage;
