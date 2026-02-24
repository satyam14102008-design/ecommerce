import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import "./Admin.css";   

function Admin() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // ✅ Admin check
  useEffect(() => {
    const username = localStorage.getItem("username");
    if (username !== "admin") {
      alert("Admin only");
      navigate("/login");
    }
  }, [navigate]);

  // ✅ Load products from API (NO localStorage)
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  // ✅ Delete only from UI state
  const handleDelete = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
  };

  return (
    <>
      <Header />

      <main className="admin-main">
        <h2 className="admin-title">Admin Panel</h2>

        <div className="admin-products">
          {products.map((p) => (
            <div key={p.id} className="admin-card">
              <img src={p.thumbnail} alt={p.title} />

              <h3>{p.title}</h3>
              <p>₹{p.price}</p>

              <button
                className="delete-btn"
                onClick={() => handleDelete(p.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Admin;