const express= require("express");
const router= express.Router();

const { protect } = require("../middleware/authMiddleWare");
const { admin } = require("../middleware/adminMiddleware");

const { getProducts, createProduct, getProductById, updateProduct, deleteProduct } = require("../controllers/productController.js");



// all products
router.route("/").get(getProducts).post(protect,admin,createProduct);
// single product
router.route("/:id").get(getProductById).put(protect,admin,updateProduct).delete(protect,admin,deleteProduct);



module.exports = router;