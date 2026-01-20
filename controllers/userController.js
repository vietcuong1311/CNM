const db = require("../config/db");

// READ - list users
exports.index = async (req, res) => {
    const [users] = await db.query("SELECT * FROM users");
    res.render("users/index", { users });
};

// SHOW CREATE FORM
exports.createForm = (req, res) => {
    res.render("users/create");
};

// CREATE
exports.create = async (req, res) => {
    const { name, email } = req.body;
    await db.query(
        "INSERT INTO users (name, email) VALUES (?, ?)",
        [name, email]
    );
    res.redirect("/users");
};

// SHOW EDIT FORM
exports.editForm = async (req, res) => {
    const [rows] = await db.query(
        "SELECT * FROM users WHERE id = ?",
        [req.params.id]
    );
    res.render("users/edit", { user: rows[0] });
};

// UPDATE
exports.update = async (req, res) => {
    const { name, email } = req.body;
    await db.query(
        "UPDATE users SET name=?, email=? WHERE id=?",
        [name, email, req.params.id]
    );
    res.redirect("/users");
};

// DELETE
exports.delete = async (req, res) => {
    await db.query(
        "DELETE FROM users WHERE id=?",
        [req.params.id]
    );
    res.redirect("/users");
};
