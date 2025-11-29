const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/products");

router.get("/", auth, admin, getProducts);
router.post("/add", auth, admin, addProduct);
router.put("/update/:id", auth, admin, updateProduct);
router.delete("/delete/:id", auth, admin, deleteProduct);

module.exports = router;
