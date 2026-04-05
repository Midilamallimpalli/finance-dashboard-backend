const db = require('../config/db');

exports.getSummary = (req, res) => {
  const summary = {};

  db.query("SELECT SUM(amount) AS total FROM records WHERE type='income'", (err, income) => {
    summary.income = income[0].total || 0;

    db.query("SELECT SUM(amount) AS total FROM records WHERE type='expense'", (err, expense) => {
      summary.expense = expense[0].total || 0;

      summary.balance = summary.income - summary.expense;

      res.json(summary);
    });
  });
};

exports.categorySummary = (req, res) => {
  db.query(
    "SELECT category, SUM(amount) as total FROM records GROUP BY category",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};