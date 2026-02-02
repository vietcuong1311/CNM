const express = require("express");
const router = express.Router();
const c = require("../controllers/product.controller");

router.get("/", c.index);
router.get("/create", c.createForm);
router.post("/create", c.create);
router.get("/edit/:id", c.editForm);
router.post("/edit/:id", c.update);
router.get("/delete/:id", c.delete);

module.exports = router;
