// EditProduct.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Products.css";

const EditProduct = ({ products, setProducts, editingProduct, setEditingProduct }) => {
  const [form, setForm] = useState(editingProduct);

  useEffect(() => {
    setForm(editingProduct);
  }, [editingProduct]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!form) return;

    try {
      const token = localStorage.getItem("token");

      // Backend update request
      await axios.put(`/api/products/update/${form._id}`, form, {
        headers: { "x-auth-token": token },
      });

      // Frontend state update
      const updated = products.map((p) =>
        p._id === form._id ? form : p
      );

      setProducts(updated);
      alert("Product updated successfully!");
      setEditingProduct(null); // close editor
    } catch (err) {
      console.log("Update error:", err);
      alert("Failed to update product!");
    }
  };

  if (!editingProduct) return null;

  return (
    <div className="product-container">
      <h3>Update Product</h3>
      <div className="product-form-card">
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Product Name"
            required
          />

          <input
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            placeholder="Price"
            required
          />

          <input
            type="text"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            placeholder="Category"
          />

          <input
            type="number"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
            placeholder="Stock"
          />

          <div className="modal-buttons">
            <button type="submit" className="btn btn-primary">Update</button>
            <button type="button" className="btn btn-secondary" onClick={() => setEditingProduct(null)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;