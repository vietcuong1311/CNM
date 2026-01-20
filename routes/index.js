const express = require("express");
const router = express.Router();
const userController = require("../controllers/productController");

router.get("/", userController.index);
router.get("/create", userController.createForm);
router.post("/create", userController.create);
router.get("/edit/:id", userController.editForm);
router.post("/edit/:id", userController.update);
router.get("/delete/:id", userController.delete);

module.exports = router;
