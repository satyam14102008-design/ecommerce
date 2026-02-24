import { Link } from "react-router-dom";

function Header() {
  const name = localStorage.getItem("username");
  return (
    <header>
      <h1>🛍️ MyShop KL University</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/Admin">Admin</Link>

      </nav>
      {/* <div id="user-display">Welcome, User</div> */}
    <div id="user-display">
        {name ? `Welcome, ${name}` : ""}
      </div>
      
    </header>
  );
}

export default Header;
