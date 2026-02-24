import React from "react";
import { useNavigate } from "react-router-dom";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "iPhone 17 Pro Max",
    price: 200.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThussNtyip2hzuXRY1weMfl_zZxoJejVRJTQ&s",
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    price: 180.0,
    image:
      "https://www.myg.in/images/thumbnails/300/300/detailed/107/711G25h1U1L._SL1500_-removebg-preview.png.png",
  },
  {
    id: 3,
    name: "Google Pixel 10 Pro",
    price: 185.0,
    image:
      "https://www.designinfo.in/wp-content/uploads/2020/12/Google-Pixel-10-Pro-Fold-5G-Moonstone-2-485x485.webp",
  },
  {
    id: 4,
    name: "iPhone 15 Pro Max",
    price: 120.0,
    image:
      "https://easyphones.co.in/cdn/shop/files/Apple_iPhone_15_Pro_Max_-_Refurbished_Black.png?v=1755515079&width=1445",
  },
];

const Products = () => {
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
      alert(`${product.name} added to cart 🛒`);
      navigate("/cart");
    } else {
      alert("Please login first 🔐");
      navigate("/login");
    }
  };

  return (
    <div className="products-container">
      <h2 className="products-title">Our Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>

            <button onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
