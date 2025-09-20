const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

// Lấy danh sách sản phẩm
// GET /products
exports.getProducts = async(req, res) => {
    try {
        const products = await Product.find().populate("supplierId");
        const suppliers = await Supplier.find(); // <- thêm dòng này

        res.render("products/list", {
            products,
            suppliers, // <- truyền xuống view
            user: req.session.user
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};


// Thêm sản phẩm
exports.createProduct = async(req, res) => {
    const { name, price, quantity, supplierId } = req.body;
    await Product.create({ name, price, quantity, supplierId });
    res.redirect("/products");
};

// Form thêm sản phẩm
// GET /products/add
exports.addProductForm = async(req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.render("products/add", { suppliers, user: req.session.user });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};