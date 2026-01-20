var express = require('express');
var router = express.Router();
const db = require('../config/db');

// LIST PRODUCTS
router.get('/', async (req, res) => {
  const [products] = await db.query("SELECT * FROM products");
  res.render('products/index', { products });
});

// SHOW CREATE FORM
router.get('/create', (req, res) => {
  res.render('products/create');
});

// CREATE
router.post('/create', async (req, res) => {
  const { name, price, quantity } = req.body;
  await db.query(
      "INSERT INTO products(name, price, quantity) VALUES (?, ?, ?)",
      [name, price, quantity]
  );
  res.redirect('/products');
});

// SHOW EDIT FORM
router.get('/edit/:id', async (req, res) => {
  const [rows] = await db.query(
      "SELECT * FROM products WHERE id = ?",
      [req.params.id]
  );

  if (rows.length === 0) {
    return res.redirect('/products');
  }

  res.render('products/edit', { product: rows[0] });
});

// UPDATE
router.post('/edit/:id', async (req, res) => {
  const { name, price, quantity } = req.body;
  await db.query(
      "UPDATE products SET name=?, price=?, quantity=? WHERE id=?",
      [name, price, quantity, req.params.id]
  );
  res.redirect('/products');
});

// DELETE
router.get('/delete/:id', async (req, res) => {
  await db.query(
      "DELETE FROM products WHERE id=?",
      [req.params.id]
  );
  res.redirect('/products');
});

module.exports = router;
