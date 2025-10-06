import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [filterProducts, setFilterProducts] = useState([]);
  const [form, setForm] = useState({
    productId: "",
    productname: "",
    productprice: "",
    productquantity: "",
    createdby: "",
    createdon: "",
  });

  const [searchTerm, setSearchTerm] = useState("");

  const API = "http://localhost:8080/Api/Product";

  // Fetch All Products
  const fetchProducts = () => {
    axios
      .get(`${API}/GetAllProduct`)
      .then((res) => {
        setProducts(res.data);
        setFilterProducts(res.data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Insert Product
  const insertProduct = () => {
    axios
      .post(`${API}/InsertProduct`, form)
      .then(() => {
        alert("Inserted successfully");
        fetchProducts();
        clearForm();
      })
      .catch(() => alert("Insert failed"));
  };

  // Update Product
  const updateProduct = (id) => {
    axios
      .put(`${API}/UpdateProduct/${id}`, form)
      .then(() => {
        alert("Updated successfully");
        fetchProducts();
        clearForm();
      })
      .catch(() => alert("Update failed"));
  };

  // Delete Product
  const deleteProduct = (id) => {
    axios
      .delete(`${API}/DeleteProduct/${id}`)
      .then(() => {
        alert("Deleted successfully");
        fetchProducts();
      })
      .catch(() => alert("Delete failed"));
  };

  // Clear Form
  const clearForm = () => {
    setForm({
      productId: "",
      productname: "",
      productprice: "",
      productquantity: "",
      createdby: "",
      createdon: "",
    });
  };

  // Search All Fields
  const handleSearch = () => {
    const term = searchTerm.toLowerCase();

    if (!term) {
      setFilterProducts(products);
      return;
    }

    const filtered = products.filter((p) =>
      Object.values(p).some((val) =>
        String(val).toLowerCase().includes(term)
      )
    );

    setFilterProducts(filtered);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Product Management</h1>

      {/* Form */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          placeholder="Product Name"
          className="border p-2"
          value={form.productname}
          onChange={(e) =>
            setForm({ ...form, productname: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Product Price"
          className="border p-2"
          value={form.productprice}
          onChange={(e) =>
            setForm({ ...form, productprice: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Product Quantity"
          className="border p-2"
          value={form.productquantity}
          onChange={(e) =>
            setForm({ ...form, productquantity: e.target.value })
          }
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mb-6">
        <button
          className="bg-green-500 text-white px-4 py-2 rounded"
          onClick={insertProduct}
        >
          Insert
        </button>
        <button
          className="bg-gray-400 text-white px-4 py-2 rounded"
          onClick={clearForm}
        >
          Clear
        </button>
      </div>

      {/* Search Box */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="border p-2 w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      {/* Table */}
      <table className="w-full border text-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Qty</th>
            <th className="border p-2">Created By</th>
            <th className="border p-2">Created On</th>
            <th className="border p-2">Edit</th>
            <th className="border p-2">Delete</th>
          </tr>
        </thead>
        <tbody>
          {filterProducts.map((p, i) => (
            <tr key={i} className="text-center hover:bg-gray-50">
              <td className="border p-2">{p.productId}</td>
              <td className="border p-2">{p.productname}</td>
              <td className="border p-2">{p.productprice}</td>
              <td className="border p-2">{p.productquantity}</td>
              <td className="border p-2">{p.createdby}</td>
              <td className="border p-2">
                {new Date(p.createdon).toLocaleString()}
              </td>
              <td className="border p-2">
                <button
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                  onClick={() => {
                    updateProduct(p.productId);
                  }}
                >
                  Edit
                </button>
              </td> 
              <td className="border p-2">
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => deleteProduct(p.productId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
