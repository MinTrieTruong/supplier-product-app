const Supplier = require("../models/Supplier");

exports.getSuppliers = async(req, res) => {
    const suppliers = await Supplier.find();
    res.render("suppliers/list", { suppliers });
};

exports.createSupplier = async(req, res) => {
    const { name, address, phone } = req.body;
    await Supplier.create({ name, address, phone });
    res.redirect("/suppliers");
};