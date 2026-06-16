const express = require("express");
const router = express.Router();
const db = require("../config/db");
const { verifyToken } = require("../middleware/auth");

// GET /api/questions - Get all questions (optionally filter by category)
router.get("/", verifyToken, async (req, res) => {
  const { category } = req.query;
  try {
    let query = "SELECT * FROM questions";
    const params = [];
    if (category) {
      query += " WHERE category = ?";
      params.push(category);
    }
    query += " ORDER BY difficulty ASC, created_at DESC";
    const [questions] = await db.execute(query, params);
    res.json(questions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// GET /api/questions/categories - Get unique categories with counts
router.get("/categories", verifyToken, async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT category, COUNT(*) as count FROM questions GROUP BY category ORDER BY category ASC",
    );
    res.json(rows.map((r) => ({ category: r.category, count: Number(r.count) })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// GET /api/questions/test/:category - Return 10 random MCQ questions for a category
router.get("/test/:category", verifyToken, async (req, res) => {
  const category = req.params.category;
  try {
    // Fetch all questions in this category
    const [all] = await db.execute("SELECT id, question, answer, difficulty FROM questions WHERE category = ?", [
      category,
    ]);

    if (all.length < 4) {
      return res.status(400).json({ message: "Not enough questions in this category to generate a test." });
    }

    // Shuffle and pick up to 10 questions
    const shuffled = all.sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(10, shuffled.length));

    // All answers pool for distractors
    const allAnswers = all.map((q) => q.answer);

    const mcq = selected.map((q) => {
      // Pick 3 wrong answers (different from correct)
      const distractors = allAnswers
        .filter((a) => a !== q.answer)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

      // Combine and shuffle options
      const options = [...distractors, q.answer].sort(() => Math.random() - 0.5);

      return {
        id: q.id,
        question: q.question,
        difficulty: q.difficulty,
        options,
        correctAnswer: q.answer,
      };
    });

    res.json(mcq);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = router;
