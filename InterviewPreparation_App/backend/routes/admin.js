const express = require("express");
const router = express.Router();
const db = require("../config/db");
const { verifyToken, isSuperAdmin } = require("../middleware/auth");

// GET /api/admin/users - Get all registered users
router.get("/users", verifyToken, isSuperAdmin, async (req, res) => {
  try {
    const [users] = await db.execute("SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// GET /api/admin/login-logs - Get all login activity logs
router.get("/login-logs", verifyToken, isSuperAdmin, async (req, res) => {
  try {
    const [logs] = await db.execute(`
      SELECT ll.id, ll.email, ll.role, ll.ip_address, ll.logged_in_at, u.name
      FROM login_logs ll
      JOIN users u ON ll.user_id = u.id
      ORDER BY ll.logged_in_at DESC
    `);
    res.json(logs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// GET /api/admin/stats - Dashboard summary stats
router.get("/stats", verifyToken, isSuperAdmin, async (req, res) => {
  try {
    const [[{ totalUsers }]] = await db.execute("SELECT COUNT(*) as totalUsers FROM users");
    const [[{ totalLogins }]] = await db.execute("SELECT COUNT(*) as totalLogins FROM login_logs");
    const [[{ todayLogins }]] = await db.execute(
      "SELECT COUNT(*) as todayLogins FROM login_logs WHERE DATE(logged_in_at) = CURDATE()",
    );
    res.json({ totalUsers: Number(totalUsers), totalLogins: Number(totalLogins), todayLogins: Number(todayLogins) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// GET /api/admin/questions - Get all questions
router.get("/questions", verifyToken, isSuperAdmin, async (req, res) => {
  try {
    const [questions] = await db.execute("SELECT * FROM questions ORDER BY created_at DESC");
    res.json(questions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// POST /api/admin/questions - Create a question
router.post("/questions", verifyToken, isSuperAdmin, async (req, res) => {
  const { question, answer, category, difficulty } = req.body;
  if (!question || !answer || !category) {
    return res.status(400).json({ message: "Question, answer, and category are required." });
  }
  try {
    const [result] = await db.execute(
      "INSERT INTO questions (question, answer, category, difficulty) VALUES (?, ?, ?, ?)",
      [question, answer, category, difficulty || "Medium"],
    );
    const [rows] = await db.execute("SELECT * FROM questions WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// PUT /api/admin/questions/:id - Update a question
router.put("/questions/:id", verifyToken, isSuperAdmin, async (req, res) => {
  const { question, answer, category, difficulty } = req.body;
  if (!question || !answer || !category) {
    return res.status(400).json({ message: "Question, answer, and category are required." });
  }
  try {
    const [result] = await db.execute(
      "UPDATE questions SET question = ?, answer = ?, category = ?, difficulty = ? WHERE id = ?",
      [question, answer, category, difficulty || "Medium", req.params.id],
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Question not found." });
    const [rows] = await db.execute("SELECT * FROM questions WHERE id = ?", [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

// DELETE /api/admin/questions/:id - Delete a question
router.delete("/questions/:id", verifyToken, isSuperAdmin, async (req, res) => {
  try {
    const [result] = await db.execute("DELETE FROM questions WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Question not found." });
    res.json({ message: "Question deleted." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error." });
  }
});

module.exports = router;
