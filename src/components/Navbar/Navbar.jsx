import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>E-Commerce</h2>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        <Link to="/wishlist">Wishlist</Link>

        <Link to="/cart">Cart</Link>

        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar; 