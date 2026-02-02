require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.use("/products", require("./src/routes/product.routes"));

app.listen(3000, () => {
  console.log("🚀 http://localhost:3000/products");
});
