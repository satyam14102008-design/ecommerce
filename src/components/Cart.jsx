import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const updated = cart.map(item => ({
      ...item,
      qty: item.qty || 1
    }));
    setCartItems(updated);
  }, []);

  const updateStorage = (items) => {
    setCartItems(items);
    localStorage.setItem("cart", JSON.stringify(items));
  };

  const increaseQty = (index) => {
    const updated = [...cartItems];
    updated[index].qty += 1;
    updateStorage(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...cartItems];

    if (updated[index].qty > 1) {
      updated[index].qty -= 1;
    } else {
      updated.splice(index, 1);
    }

    updateStorage(updated);
  };

  return (
    <>
      <Header />

      <div style={{ paddingTop: "120px", paddingBottom: "80px", textAlign: "center" }}>
        <h1>Your Cart</h1>

        {cartItems.length === 0 ? (
          <h3>No items in cart</h3>
        ) : (
          <div className="products">
            {cartItems.map((item, index) => (
              <div className="product" key={index}>
                <img src={item.thumbnail} alt={item.title} />
                <h3>{item.title}</h3>

                {/* ✅ TOTAL PRICE FIX */}
                <p>
                  ${item.price} × {item.qty} = 
                  <b> ${item.price * item.qty}</b>
                </p>

                <div style={{ display: "flex", gap: "10px", justifyContent: "center", alignItems: "center" }}>
                  <button onClick={() => decreaseQty(index)}>-</button>
                  <span>Qty: {item.qty}</span>
                  <button onClick={() => increaseQty(index)}>+</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;