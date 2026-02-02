const service = require("../services/product.service");

exports.index = async (req, res) => {
  const products = await service.getAll();
  res.render("products/index", { products });
};

exports.createForm = (req, res) => {
  res.render("products/create");
};

exports.create = async (req, res) => {
  await service.create(req.body);
  res.redirect("/products");
};

exports.editForm = async (req, res) => {
  const product = await service.findById(req.params.id);
  res.render("products/edit", { product });
};

exports.update = async (req, res) => {
  await service.update(req.params.id, req.body);
  res.redirect("/products");
};

exports.delete = async (req, res) => {
  await service.remove(req.params.id);
  res.redirect("/products");
};
