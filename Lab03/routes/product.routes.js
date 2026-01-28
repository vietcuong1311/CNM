const express = require("express");
const Product = require("../models/Product");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const upload = multer({ dest: "uploads/" });
const router = express.Router();

/* READ */
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.render("products/index", { products });
});

/* CREATE FORM */
router.get("/create", (req, res) => {
  res.render("products/create");
});

/* CREATE */
router.post("/create", upload.single("image"), async (req, res) => {
  const result = await cloudinary.uploader.upload(req.file.path);

  await Product.create({
    name: req.body.name,
    price: req.body.price,
    quantity: req.body.quantity,
    imageUrl: result.secure_url
  });

  res.redirect("/products");
});

/* EDIT FORM */
router.get("/edit/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render("products/edit", { product });
});

/* UPDATE */
router.post("/edit/:id", async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/products");
});

/* DELETE */
router.get("/delete/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect("/products");
});

module.exports = router;
