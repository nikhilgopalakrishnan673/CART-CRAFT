const Product = require("../model/product.js");
const cloudinary = require("../config/cloudinary.js");


const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const { name, price, description, category, stock } = req.body;
        let imageUrl = '';
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            console.log("Cloudinary upload result:", result);
            imageUrl = result.secure_url;
        }
        const product = new Product({ name, price, description, category, stock, imageUrl });
        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ message:"Error creating product", error: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { name, price, description, category, stock } = req.body;
       const product = await Product.findById(req.params.id);
       if (product){
        product.name = name || product.name;
        product.price = price || product.price;
        product.description = description || product.description;
        product.category = category || product.category;
        product.stock = stock || product.stock;
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            console.log("Cloudinary upload result:", result);
            product.imageUrl = result.secure_url;
        }
        const updatedProduct = await product.save();
        res.status(200).json(updatedProduct);
       }
       else {
        res.status(404).json({ message: "Product not found" });
       }
    } catch (error) {
        res.status(500).json({ message: "Error updating product", error: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if(!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting product", error: error.message });
    }
};

module.exports = { getProducts, createProduct, getProductById, updateProduct, deleteProduct };
