import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <div>
      <Link to="/">Home</Link> | <Link to="/cart">Cart - {cartCount}</Link> | <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
    </div>
  );
}

export default Navbar;