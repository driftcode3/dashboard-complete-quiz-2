import { useEffect, useState } from "react";
import axios from "axios";
import "./Products.css";

export default function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteProductId, setDeleteProductId] = useState(null);

  const token = localStorage.getItem("token");

  const loadProducts = async () => {
    try {
      const res = await axios.get("/api/products", {
        headers: { "x-auth-token": token },
      });
      setProducts(res.data?.data || []);
    } catch (err) {
      console.log("Error loading products:", err);
      setProducts([]);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/products/delete/${id}`, {
        headers: { "x-auth-token": token },
      });
      setDeleteProductId(null);
      await loadProducts();
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

  const handleUpdate = async () => {
    if (!editingProduct) return;
    try {
      await axios.put(`/api/products/update/${editingProduct._id}`, editingProduct, {
        headers: { "x-auth-token": token },
      });
      setEditingProduct(null);
      await loadProducts();
      alert("Product updated successfully!");
    } catch (err) {
      console.log("Update error:", err);
      alert("Failed to update product!");
    }
  };

  return (
    <div className="product-container">
      <h2>Products List</h2>

      <div className="product-table-container">
      <table className="product-table" border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6">No Products Found</td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p._id}>
                <td>{p._id}</td>
                <td>{p.name}</td>
                <td>Rs. {p.price}</td>
                <td>{p.category}</td>
                <td>{p.stock}</td>
                <td>
                  <button className="btn btn-warning" onClick={() => setEditingProduct({ ...p })}>Edit</button>
                  <button className="btn btn-danger" onClick={() => setDeleteProductId(p._id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="confirm-modal-overlay">
          <div className="confirm-modal order-form-card">
            <h5>Edit Product</h5>
            <input
              type="text"
              value={editingProduct.name}
              onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
            />
            <input
              type="number"
              value={editingProduct.price}
              onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
            />
            <input
              type="text"
              value={editingProduct.category}
              onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
            />
            <input
              type="number"
              value={editingProduct.stock}
              onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
            />
            <div className="modal-buttons">
              <button className="btn btn-primary" onClick={handleUpdate}>Save</button>
              <button className="btn btn-secondary" onClick={() => setEditingProduct(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteProductId && (
        <div className="confirm-modal-overlay">
          <div className="confirm-modal">
            <h5>Confirm Delete</h5>
            <p>Are you sure you want to delete this product?</p>
            <div className="modal-buttons">
              <button className="btn btn-danger" onClick={() => handleDelete(deleteProductId)}>Delete</button>
              <button className="btn btn-secondary" onClick={() => setDeleteProductId(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
