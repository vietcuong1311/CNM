var express = require('express');
var router = express.Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
  const [users] = await db.query("SELECT * FROM users");
  res.render('users/index', { users });
});

router.get('/create', (req, res) => {
  res.render('users/create');
});

router.post('/create', async (req, res) => {
  const { name, email } = req.body;
  await db.query(
      "INSERT INTO users(name, email) VALUES (?, ?)",
      [name, email]
  );
  res.redirect('/users');
});

router.get('/edit/:id', async (req, res) => {
  const [rows] = await db.query(
      "SELECT * FROM users WHERE id = ?",
      [req.params.id]
  );

  if (rows.length === 0) {
    return res.redirect('/users');
  }

  res.render('users/edit', { user: rows[0] });
});

router.post('/edit/:id', async (req, res) => {
  const { name, email } = req.body;
  await db.query(
      "UPDATE users SET name = ?, email = ? WHERE id = ?",
      [name, email, req.params.id]
  );
  res.redirect('/users');
});

router.get('/delete/:id', async (req, res) => {
  await db.query(
      "DELETE FROM users WHERE id = ?",
      [req.params.id]
  );
  res.redirect('/users');
});

module.exports = router;
