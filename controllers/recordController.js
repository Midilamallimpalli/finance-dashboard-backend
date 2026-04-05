const db = require('../config/db');


exports.createRecord = (req, res) => {
  const { amount, type, category, date, notes } = req.body;

  if (!amount || !type) {
    return res.status(400).json({ msg: "Missing fields" });
  }

  db.query(
    "INSERT INTO records (user_id,amount,type,category,date,notes) VALUES (?,?,?,?,?,?)",
    [req.user.id, amount, type, category, date, notes],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Record added" });
    }
  );
};

exports.getRecords = (req, res) => {
  db.query("SELECT * FROM records", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Update record
exports.updateRecord = (req, res) => {
  const { amount, type, category, date, notes } = req.body;

  db.query(
    "UPDATE records SET amount=?, type=?, category=?, date=?, notes=? WHERE id=?",
    [amount, type, category, date, notes, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Record updated" });
    }
  );
};

// Delete record
exports.deleteRecord = (req, res) => {
  db.query("DELETE FROM records WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ msg: "Record deleted" });
  });
};

exports.getRecords = (req, res) => {
  const { type, category, startDate, endDate } = req.query;

  let query = "SELECT * FROM records WHERE 1=1";
  let values = [];

  if (type) {
    query += " AND type=?";
    values.push(type);
  }

  if (category) {
    query += " AND category=?";
    values.push(category);
  }

  if (startDate && endDate) {
    query += " AND date BETWEEN ? AND ?";
    values.push(startDate, endDate);
  }

  db.query(query, values, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};