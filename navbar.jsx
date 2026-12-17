
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">ShopEZ</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">My Orders</Link>
      </div>

      <div className="nav-buttons">
        <Link to="/login">Login</Link>
        <Link to="/register" className="signup">
          Sign Up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
