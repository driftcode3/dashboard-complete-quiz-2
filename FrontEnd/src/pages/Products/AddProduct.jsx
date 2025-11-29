import { useState } from "react";
import axios from "axios";
import "./Products.css";
export default function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
  });

  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.name || !product.price || !product.category || !product.stock) {
      return setError("All fields are required");
    }

    try {
      await axios.post(
        "/api/products/add",
        product,
        { headers: { "x-auth-token": token } }
      );

      alert("Product added!");
      setProduct({ name: "", price: "", category: "", stock: "" });
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Error adding product");
    }
  };

  return (
    <div className="product-container">
      <h3>Add Product</h3>
      <div className="product-form-card">
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Product Name"
          value={product.name}
          onChange={(e) =>
            setProduct({ ...product, name: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={product.price}
          onChange={(e) =>
            setProduct({ ...product, price: e.target.value })
          }
        />

        <input
          placeholder="Category"
          value={product.category}
          onChange={(e) =>
            setProduct({ ...product, category: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Stock"
          value={product.stock}
          onChange={(e) =>
            setProduct({ ...product, stock: e.target.value })
          }
        />

        {error && <div className="invalid-feedback">{error}</div>}

        <button type="submit" className="btn btn-primary">Add Product</button>
      </form>
      </div>
    </div>
  );
}
