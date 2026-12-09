const express= require("express");
const router= express.Router();

const { protect } = require("../middleware/authMiddleWare");
const { admin } = require("../middleware/adminMiddleware");

const { getProducts, createProduct, getProductById, updateProduct, deleteProduct } = require("../controllers/productController.js");

const multer = require("multer");
const upload = multer({ dest: "uploads/" }); // Temporary storage for uploaded files


// all products
router.route("/").get(getProducts).post(protect,admin,upload.single("image"),createProduct);
// single product
router.route("/:id").get(getProductById).put(protect,admin,upload.single("image"),updateProduct).delete(protect,admin,upload.single("image"),deleteProduct);



module.exports = router;