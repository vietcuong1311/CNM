const db = require("../config/db");

// LIST
exports.index = async (req, res) => {
    const [products] = await db.query("SELECT * FROM products");
    res.render("products/index", { products });
};

// CREATE FORM
exports.createForm = (req, res) => {
    res.render("products/create");
};

// CREATE
exports.create = async (req, res) => {
    const { name, price, quantity } = req.body;
    await db.query(
        "INSERT INTO products(name, price, quantity) VALUES (?, ?, ?)",
        [name, price, quantity]
    );
    res.redirect("/products");
};

// EDIT FORM
exports.editForm = async (req, res) => {
    const [rows] = await db.query(
        "SELECT * FROM products WHERE id = ?",
        [req.params.id]
    );
    res.render("products/edit", { product: rows[0] });
};

// UPDATE
exports.update = async (req, res) => {
    const { name, price, quantity } = req.body;
    await db.query(
        "UPDATE products SET name=?, price=?, quantity=? WHERE id=?",
        [name, price, quantity, req.params.id]
    );
    res.redirect("/products");
};

// DELETE
exports.delete = async (req, res) => {
    await db.query(
        "DELETE FROM products WHERE id=?",
        [req.params.id]
    );
    res.redirect("/products");
};
