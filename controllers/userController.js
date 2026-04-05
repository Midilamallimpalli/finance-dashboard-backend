const db = require('../config/db');

// Get all users (Admin only)
exports.getUsers = (req, res) => {
  db.query("SELECT id,name,email,role,status FROM users", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Update user role/status
exports.updateUser = (req, res) => {
  const { role, status } = req.body;

  db.query(
    "UPDATE users SET role=?, status=? WHERE id=?",
    [role, status, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "User updated" });
    }
  );
};